import type { Metadata } from "next";
import "./globals.css";
import Pwa from "@/components/Pwa";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NjoftimetLive } from "@/components/NjoftimetLive";

export const metadata: Metadata = {
  title: "RideShare · Udhëtimet për AAB",
  description: "Demonstrim me udhëtime fiktive për në AAB.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getServerSession(authOptions);
  return <html lang="sq"><body><Pwa /><NjoftimetLive kycur={Boolean(session?.user?.id)} />{children}</body></html>;
}
