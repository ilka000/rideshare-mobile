import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId || !/^\d+$/.test(userId)) return Response.json({ error: "Hyr në llogari." }, { status: 401 });
  try {
    const sql = getSql();
    const notifications = await sql`SELECT n.id, n.kerkesa_id, n.lloji, n.krijuar_me, n.lexuar_me, k.udhetim_id,
      u.nisja, u.destinacioni, u.ora
      FROM njoftimet n JOIN kerkesat k ON k.id = n.kerkesa_id
      JOIN udhetimet u ON u.id = k.udhetim_id
      WHERE n.udhetar_id = ${userId} AND k.udhetar_id = ${userId}
      ORDER BY n.krijuar_me DESC LIMIT 100`;
    return Response.json({ notifications }, { headers: { "Cache-Control": "no-store, private" } });
  } catch { return Response.json({ error: "Njoftimet nuk mund të lexohen." }, { status: 503 }); }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId || !/^\d+$/.test(userId)) return Response.json({ error: "Hyr në llogari." }, { status: 401 });
  let id: string;
  try { const body = await request.json(); id = String(body.id ?? ""); } catch { return Response.json({ error: "Kërkesë e pavlefshme." }, { status: 400 }); }
  if (!/^\d+$/.test(id)) return Response.json({ error: "Njoftimi nuk u gjet." }, { status: 404 });
  try {
    const sql = getSql();
    const rows = await sql`UPDATE njoftimet n SET lexuar_me = COALESCE(n.lexuar_me, NOW())
      FROM kerkesat k WHERE n.id = ${id} AND n.kerkesa_id = k.id
      AND n.udhetar_id = ${userId} AND k.udhetar_id = ${userId}
      RETURNING k.udhetim_id`;
    if (!rows[0]) return Response.json({ error: "Njoftimi nuk u gjet." }, { status: 404 });
    return Response.json({ udhetimId: rows[0].udhetim_id });
  } catch { return Response.json({ error: "Leximi nuk u ruajt. Provo përsëri." }, { status: 503 }); }
}
