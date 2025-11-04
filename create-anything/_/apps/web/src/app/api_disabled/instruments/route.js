import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const instruments = await sql`
      SELECT id, name FROM instruments 
      ORDER BY name ASC
    `;

    return Response.json({
      success: true,
      data: instruments,
    });
  } catch (error) {
    console.error("Error fetching instruments:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to fetch instruments",
      },
      { status: 500 }
    );
  }
}