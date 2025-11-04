import sql from "@/app/api/utils/sql";

// GET /api/profiles - List profiles with filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const collaborationType = searchParams.get("collaborationType") || "";
    const isHiring = searchParams.get("isHiring");
    const availableForHire = searchParams.get("availableForHire");
    const limit = parseInt(searchParams.get("limit")) || 50;
    const offset = parseInt(searchParams.get("offset")) || 0;

    // Build the query with filters
    let whereConditions = [];
    let params = [];
    let paramIndex = 1;

    // Search filter
    if (search) {
      whereConditions.push(`(
        LOWER(p.name) LIKE LOWER($${paramIndex}) OR 
        LOWER(p.bio) LIKE LOWER($${paramIndex}) OR
        LOWER(p.location) LIKE LOWER($${paramIndex})
      )`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    // Collaboration type filter
    if (collaborationType && collaborationType !== "all") {
      if (collaborationType === "hiring") {
        whereConditions.push(`p.is_hiring = true`);
      } else if (collaborationType === "hire") {
        whereConditions.push(`p.available_for_hire = true`);
      } else {
        whereConditions.push(`p.collaboration_type = $${paramIndex}`);
        params.push(collaborationType);
        paramIndex++;
      }
    }

    // Hiring status filters
    if (isHiring === "true") {
      whereConditions.push(`p.is_hiring = true`);
    }
    if (availableForHire === "true") {
      whereConditions.push(`p.available_for_hire = true`);
    }

    const whereClause =
      whereConditions.length > 0
        ? "WHERE " + whereConditions.join(" AND ")
        : "";

    const query = `
      SELECT 
        p.*,
        COALESCE(
          json_agg(DISTINCT i.name) FILTER (WHERE i.name IS NOT NULL), 
          '[]'::json
        ) as instruments,
        COALESCE(
          json_agg(DISTINCT g.name) FILTER (WHERE g.name IS NOT NULL), 
          '[]'::json
        ) as genres
      FROM profiles p
      LEFT JOIN profile_instruments pi ON p.id = pi.profile_id
      LEFT JOIN instruments i ON pi.instrument_id = i.id
      LEFT JOIN profile_genres pg ON p.id = pg.profile_id
      LEFT JOIN genres g ON pg.genre_id = g.id
      ${whereClause}
      GROUP BY p.id
      ORDER BY p.rating DESC, p.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    params.push(limit, offset);

    const profiles = await sql(query, params);

    return Response.json({
      success: true,
      data: profiles,
      count: profiles.length,
    });
  } catch (error) {
    console.error("Error fetching profiles:", error);
    return Response.json(
      { success: false, error: "Failed to fetch profiles" },
      { status: 500 },
    );
  }
}

// POST /api/profiles - Create new profile
export async function POST(request) {
  try {
    const data = await request.json();
    const {
      name,
      email,
      avatar_url,
      bio,
      location,
      experience,
      collaboration_type,
      is_hiring = false,
      available_for_hire = false,
      instruments = [],
      genres = [],
    } = data;

    // Validate required fields
    if (!name || !email || !collaboration_type) {
      return Response.json(
        {
          success: false,
          error: "Name, email, and collaboration type are required",
        },
        { status: 400 },
      );
    }

    // Insert profile first
    const [profile] = await sql`
      INSERT INTO profiles (
        name, email, avatar_url, bio, location, experience, 
        collaboration_type, is_hiring, available_for_hire
      ) VALUES (
        ${name}, ${email}, ${avatar_url}, ${bio}, ${location}, ${experience},
        ${collaboration_type}, ${is_hiring}, ${available_for_hire}
      ) RETURNING *
    `;

    // Insert instruments if provided
    if (instruments.length > 0) {
      for (const instrumentName of instruments) {
        // Get or create instrument
        const [instrument] = await sql`
          INSERT INTO instruments (name) VALUES (${instrumentName})
          ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
          RETURNING id
        `;

        // Link to profile
        await sql`
          INSERT INTO profile_instruments (profile_id, instrument_id)
          VALUES (${profile.id}, ${instrument.id})
        `;
      }
    }

    // Insert genres if provided
    if (genres.length > 0) {
      for (const genreName of genres) {
        // Get or create genre
        const [genre] = await sql`
          INSERT INTO genres (name) VALUES (${genreName})
          ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
          RETURNING id
        `;

        // Link to profile
        await sql`
          INSERT INTO profile_genres (profile_id, genre_id)
          VALUES (${profile.id}, ${genre.id})
        `;
      }
    }

    return Response.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Error creating profile:", error);
    if (
      error.message.includes("duplicate key value violates unique constraint")
    ) {
      return Response.json(
        { success: false, error: "Email already exists" },
        { status: 409 },
      );
    }
    return Response.json(
      { success: false, error: "Failed to create profile" },
      { status: 500 },
    );
  }
}
