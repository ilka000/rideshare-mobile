import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId || !/^\d+$/.test(userId)) {
    return Response.json({ error: "Hyr në llogari para se të pranosh." }, { status: 401 });
  }

  const { id } = await params;
  if (!/^\d+$/.test(id) || id.replace(/^0+/, "") === "") {
    return Response.json({ error: "ID-ja e kërkesës nuk është e vlefshme." }, { status: 400 });
  }

  try {
    const sql = getSql();
    const rows = await sql`SELECT * FROM prano_kerkese(${id}::BIGINT, ${userId}::TEXT)`;
    const result = rows[0] as { outcome: string; udhetim_id: string | null } | undefined;
    switch (result?.outcome) {
      case "accepted":
        return Response.json({ accepted: true, tripId: result.udhetim_id });
      case "already_accepted":
        return Response.json({ accepted: true, alreadyAccepted: true, tripId: result.udhetim_id });
      case "forbidden":
        return Response.json({ error: "Pranimi lejohet vetëm për shoferin pronar." }, { status: 403 });
      case "not_found":
        return Response.json({ error: "Kërkesa nuk u gjet." }, { status: 404 });
      case "no_seats":
        return Response.json({ error: "Nuk ka vende të lira për këtë kërkesë." }, { status: 409 });
      case "not_pending":
        return Response.json({ error: "Kërkesa nuk është më në pritje." }, { status: 409 });
      default:
        return Response.json({ error: "Pranimi nuk u krye." }, { status: 409 });
    }
  } catch {
    return Response.json({ error: "Pranimi nuk u ruajt. Provo përsëri." }, { status: 503 });
  }
}
