import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const genres = await sql`
      SELECT id, name FROM genres 
      ORDER BY name ASC
    `;

    return Response.json({
      success: true,
      data: genres,
    });
  } catch (error) {
    console.error("Error fetching genres:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to fetch genres",
      },
      { status: 500 }
    );
  }
}