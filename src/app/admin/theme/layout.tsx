import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ThemeLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	try {
		const supabase = await createClient();

		const {
			data: { user },
		} = await supabase.auth.getUser();

		// if (!user) {
		//   redirect('/admin/login')
		// }
		//
		return <div className="min-h-screen bg-gray-50">{children}</div>;
	} catch {
		// If there's an error (e.g., missing env vars), redirect to login
		// redirect('/admin/login')
	}
}
