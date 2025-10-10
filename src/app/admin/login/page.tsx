"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminLogin() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const { signIn, user, isAdmin } = useAuth();
	const router = useRouter();

	// Redirect if user is already authenticated and is admin
	useEffect(() => {
		if (user && isAdmin) {
			console.log('User is authenticated and is admin, redirecting to dashboard...');
			// Use a longer delay to ensure auth state is fully propagated
			setTimeout(() => {
				console.log('Executing redirect now...');
				// Try router first, then fallback to window.location
				try {
					router.replace("/admin/dashboard");
				} catch (error) {
					console.error('Router redirect failed, using window.location:', error);
					window.location.href = "/admin/dashboard";
				}
			}, 1000);
		}
	}, [user, isAdmin, router]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		console.log('Attempting login with:', email);
		const { error } = await signIn(email, password);

		if (error) {
			console.error('Login error:', error);
			setError(error.message);
		} else {
			console.log('Login successful, useEffect will handle redirect...');
		}

		setLoading(false);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Admin Login
					</h2>
					<p className="mt-2 text-center text-sm text-gray-600">
						Sign in to access the admin panel
					</p>
				</div>

				<Card className="p-8">
					<form className="space-y-6" onSubmit={handleSubmit}>
						{error && (
							<div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
								{error}
							</div>
						)}

						<div>
							<label
								htmlFor="email"
								className="block text-sm font-medium text-gray-700"
							>
								Email address
							</label>
							<input
								id="email"
								name="email"
								type="email"
								autoComplete="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
								placeholder="Enter your email"
							/>
						</div>

						<div>
							<label
								htmlFor="password"
								className="block text-sm font-medium text-gray-700"
							>
								Password
							</label>
							<input
								id="password"
								name="password"
								type="password"
								autoComplete="current-password"
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
								placeholder="Enter your password"
							/>
						</div>

						<div>
							<Button type="submit" disabled={loading} className="w-full">
								{loading ? "Signing in..." : "Sign in"}
							</Button>
						</div>

						<div className="text-center">
							<Link
								href="/admin/signup"
								className="text-sm text-indigo-600 hover:text-indigo-500"
							>
								Don&apost have an account? Sign up
							</Link>
						</div>
					</form>
				</Card>
			</div>
		</div>
	);
}
