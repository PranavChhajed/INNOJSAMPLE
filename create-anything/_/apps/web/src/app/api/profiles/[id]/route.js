import sql from '@/app/api/utils/sql';

// GET /api/profiles/[id] - Get single profile
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const [profile] = await sql`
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
      WHERE p.id = ${id}
      GROUP BY p.id
    `;

    if (!profile) {
      return Response.json(
        { success: false, error: 'Profile not found' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: profile
    });

  } catch (error) {
    console.error('Error fetching profile:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

// PUT /api/profiles/[id] - Update profile
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const data = await request.json();
    const {
      name,
      email,
      avatar_url,
      bio,
      location,
      experience,
      collaboration_type,
      is_hiring,
      available_for_hire,
      instruments,
      genres
    } = data;

    // Check if profile exists
    const [existingProfile] = await sql`
      SELECT id FROM profiles WHERE id = ${id}
    `;

    if (!existingProfile) {
      return Response.json(
        { success: false, error: 'Profile not found' },
        { status: 404 }
      );
    }

    // Start transaction
    const result = await sql.transaction(async (txn) => {
      // Build dynamic update query
      const updateFields = [];
      const updateValues = [];
      let paramIndex = 1;

      if (name !== undefined) {
        updateFields.push(`name = $${paramIndex}`);
        updateValues.push(name);
        paramIndex++;
      }
      if (email !== undefined) {
        updateFields.push(`email = $${paramIndex}`);
        updateValues.push(email);
        paramIndex++;
      }
      if (avatar_url !== undefined) {
        updateFields.push(`avatar_url = $${paramIndex}`);
        updateValues.push(avatar_url);
        paramIndex++;
      }
      if (bio !== undefined) {
        updateFields.push(`bio = $${paramIndex}`);
        updateValues.push(bio);
        paramIndex++;
      }
      if (location !== undefined) {
        updateFields.push(`location = $${paramIndex}`);
        updateValues.push(location);
        paramIndex++;
      }
      if (experience !== undefined) {
        updateFields.push(`experience = $${paramIndex}`);
        updateValues.push(experience);
        paramIndex++;
      }
      if (collaboration_type !== undefined) {
        updateFields.push(`collaboration_type = $${paramIndex}`);
        updateValues.push(collaboration_type);
        paramIndex++;
      }
      if (is_hiring !== undefined) {
        updateFields.push(`is_hiring = $${paramIndex}`);
        updateValues.push(is_hiring);
        paramIndex++;
      }
      if (available_for_hire !== undefined) {
        updateFields.push(`available_for_hire = $${paramIndex}`);
        updateValues.push(available_for_hire);
        paramIndex++;
      }

      // Add updated_at
      updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

      let updatedProfile = existingProfile;

      // Update profile if there are fields to update
      if (updateFields.length > 1) { // > 1 because updated_at is always included
        const updateQuery = `
          UPDATE profiles 
          SET ${updateFields.join(', ')}
          WHERE id = $${paramIndex}
          RETURNING *
        `;
        updateValues.push(id);
        
        [updatedProfile] = await txn(updateQuery, updateValues);
      }

      // Update instruments if provided
      if (instruments !== undefined) {
        // Remove existing instruments
        await txn`DELETE FROM profile_instruments WHERE profile_id = ${id}`;
        
        // Add new instruments
        for (const instrumentName of instruments) {
          const [instrument] = await txn`
            INSERT INTO instruments (name) VALUES (${instrumentName})
            ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
            RETURNING id
          `;
          
          await txn`
            INSERT INTO profile_instruments (profile_id, instrument_id)
            VALUES (${id}, ${instrument.id})
          `;
        }
      }

      // Update genres if provided
      if (genres !== undefined) {
        // Remove existing genres
        await txn`DELETE FROM profile_genres WHERE profile_id = ${id}`;
        
        // Add new genres
        for (const genreName of genres) {
          const [genre] = await txn`
            INSERT INTO genres (name) VALUES (${genreName})
            ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
            RETURNING id
          `;
          
          await txn`
            INSERT INTO profile_genres (profile_id, genre_id)
            VALUES (${id}, ${genre.id})
          `;
        }
      }

      return updatedProfile;
    });

    return Response.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error updating profile:', error);
    if (error.message.includes('duplicate key value violates unique constraint')) {
      return Response.json(
        { success: false, error: 'Email already exists' },
        { status: 409 }
      );
    }
    return Response.json(
      { success: false, error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}

// DELETE /api/profiles/[id] - Delete profile
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    // Check if profile exists
    const [existingProfile] = await sql`
      SELECT id FROM profiles WHERE id = ${id}
    `;

    if (!existingProfile) {
      return Response.json(
        { success: false, error: 'Profile not found' },
        { status: 404 }
      );
    }

    // Delete profile (cascade will handle related records)
    await sql`DELETE FROM profiles WHERE id = ${id}`;

    return Response.json({
      success: true,
      message: 'Profile deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting profile:', error);
    return Response.json(
      { success: false, error: 'Failed to delete profile' },
      { status: 500 }
    );
  }
}