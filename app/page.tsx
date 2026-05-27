import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import Navbar from "@/app/components/Navbar";
import HomePageClient from "./HomePageClient";

export default async function Page() {
  const session = await getSession();
  if (!session.userId) redirect("/login");
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar userName={session.name ?? session.email ?? "User"} />
      <main className="flex-1 flex flex-col">
        <HomePageClient />
      </main>
    </div>
  );
}
