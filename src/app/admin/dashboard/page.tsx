"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

import {
	Chart as ChartJS,
	ArcElement,
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
	Title,
} from "chart.js";
import { Pie, Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
	ArcElement,
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
	Title,
);

interface ContactSubmission {
	id: number;
	name: string;
	email: string;
	consultation_type: string;
	preferred_date: string;
	preferred_time: string;
	message: string;
	created_at: string;
}

export default function AdminDashboard() {
	const { user, signOut, isAdmin, loading: authLoading } = useAuth();
	const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
	const [loading, setLoading] = useState(true);
	const router = useRouter();

	useEffect(() => {
		if (!authLoading && (!user || !isAdmin)) {
			router.push("/admin/login");
		}
	}, [user, isAdmin, authLoading, router]);

	useEffect(() => {
		if (isAdmin) {
			fetchSubmissions();
		}
	}, [isAdmin]);

	const fetchSubmissions = async () => {
		try {
			const { data, error } = await supabase
				.from("bookings")
				.select("*")
				.order("created_at", { ascending: false });

			if (error) throw error;
			setSubmissions(data || []);
		} catch (error) {
			console.error("Error fetching submissions:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSignOut = async () => {
		await signOut();
	};

	// ---------- Chart Data Computation ----------
	const consultationTypeData = () => {
		const counts: Record<string, number> = {};
		submissions.forEach((s) => {
			counts[s.consultation_type] = (counts[s.consultation_type] || 0) + 1;
		});
		const labels = Object.keys(counts);
		const values = Object.values(counts);

		return {
			labels,
			datasets: [
				{
					label: "Consultations",
					data: values,
					backgroundColor: [
						"#6366f1",
						"#10b981",
						"#f59e0b",
						"#ef4444",
						"#3b82f6",
					],
				},
			],
		};
	};

	const monthlyData = () => {
		const counts: Record<string, number> = {};
		submissions.forEach((s) => {
			const month = new Date(s.created_at).toLocaleString("default", {
				month: "short",
			});
			counts[month] = (counts[month] || 0) + 1;
		});
		const labels = Object.keys(counts);
		const values = Object.values(counts);

		return {
			labels,
			datasets: [
				{
					label: "Submissions per Month",
					data: values,
					backgroundColor: "#6366f1",
				},
			],
		};
	};

	const statusData = () => {
		const counts: Record<string, number> = {};

		submissions.forEach((s: ContactSubmission) => {
			// Safely check if status exists (some old records might not have it)
			const status = (s as unknown as { status?: string }).status ?? "pending";
			counts[status] = (counts[status] || 0) + 1;
		});

		const labels = Object.keys(counts);
		const values = Object.values(counts);

		return {
			labels,
			datasets: [
				{
					label: "Booking Status",
					data: values,
					backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
				},
			],
		};
	};

	// -------------------- UI --------------------
	if (authLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
					<p className="mt-4 text-gray-600">Loading...</p>
				</div>
			</div>
		);
	}

	if (!isAdmin) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<Card className="p-8 text-center">
					<h2 className="text-2xl font-bold text-gray-900 mb-4">
						Access Denied
					</h2>
					<p className="text-gray-600 mb-6">
						You don&apos;t have admin privileges.
					</p>
					<Link href="/admin/login">
						<Button>Go to Login</Button>
					</Link>
				</Card>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">
								Admin Dashboard
							</h1>
							<p className="text-gray-600">Welcome back, {user?.email}</p>
						</div>
						<div className="flex space-x-4">
							<Link href="/admin/theme">
								<Button variant="outline">Theme Settings</Button>
							</Link>
							<Button onClick={handleSignOut} variant="outline">
								Sign Out
							</Button>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					<div className="mb-8">
						<h2 className="text-2xl font-bold text-gray-900 mb-4">
							Contact Form Submissions
						</h2>
						<p className="text-gray-600">
							Manage and view all contact form submissions
						</p>
					</div>

					{/* --- Charts Section --- */}
					{submissions.length > 0 && (
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
							<Card className="p-4">
								<h3 className="text-lg font-semibold mb-4 text-gray-800">
									Consultations by Type
								</h3>
								<Pie data={consultationTypeData()} />
							</Card>

							<Card className="p-4">
								<h3 className="text-lg font-semibold mb-4 text-gray-800">
									Monthly Submissions
								</h3>
								<Bar data={monthlyData()} />
							</Card>

							<Card className="p-4">
								<h3 className="text-lg font-semibold mb-4 text-gray-800">
									Status Distribution
								</h3>
								<Doughnut data={statusData()} />
							</Card>
						</div>
					)}

					{/* --- Submissions List --- */}
					{loading ? (
						<div className="text-center py-8">
							<div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
							<p className="mt-2 text-gray-600">Loading submissions...</p>
						</div>
					) : (
						<div className="space-y-6">
							{submissions.length === 0 ? (
								<Card className="p-8 text-center">
									<p className="text-gray-600">No submissions yet.</p>
								</Card>
							) : (
								submissions.map((submission) => (
									<Card key={submission.id} className="p-6">
										<div className="flex justify-between items-start mb-4">
											<div>
												<h3 className="text-lg font-semibold text-gray-900">
													{submission.name}
												</h3>
												<p className="text-gray-600">{submission.email}</p>
											</div>
											<span className="text-sm text-gray-500">
												{new Date(submission.created_at).toLocaleDateString()}
											</span>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
											<div>
												<p className="text-sm font-medium text-gray-700">
													Consultation Type
												</p>
												<p className="text-gray-900">
													{submission.consultation_type}
												</p>
											</div>
											{submission.preferred_date && (
												<div>
													<p className="text-sm font-medium text-gray-700">
														Preferred Date
													</p>
													<p className="text-gray-900">
														{new Date(
															submission.preferred_date,
														).toLocaleDateString()}
													</p>
												</div>
											)}
											{submission.preferred_time && (
												<div>
													<p className="text-sm font-medium text-gray-700">
														Preferred Time
													</p>
													<p className="text-gray-900">
														{submission.preferred_time}
													</p>
												</div>
											)}
										</div>

										{submission.message && (
											<div>
												<p className="text-sm font-medium text-gray-700 mb-2">
													Message
												</p>
												<p className="text-gray-900 bg-gray-50 p-3 rounded-md">
													{submission.message}
												</p>
											</div>
										)}
									</Card>
								))
							)}
						</div>
					)}
				</div>
			</main>
		</div>
	);
}
