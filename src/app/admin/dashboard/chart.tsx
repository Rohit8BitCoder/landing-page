"use client";

import { Card } from "@/components/ui/card";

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

export default function ChartDashboard({
	submissions,
}: {
	submissions: ContactSubmission[];
}) {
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

	return (
		<div className="min-h-screen bg-gray-50">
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
				</div>
			</main>
		</div>
	);
}
