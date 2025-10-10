"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

interface AuthContextType {
	user: User | null;
	session: Session | null;
	loading: boolean;
	signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
	signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
	signOut: () => Promise<void>;
	isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [session, setSession] = useState<Session | null>(null);
	const [loading, setLoading] = useState(true);
	const [isAdmin, setIsAdmin] = useState(false);

	useEffect(() => {
		// Get initial session
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session);
			setUser(session?.user ?? null);
			checkAdminStatus(session?.user?.id);
			setLoading(false);
		});

		// Listen for auth changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange(async (event, session) => {
			setSession(session);
			setUser(session?.user ?? null);
			checkAdminStatus(session?.user?.id);
			setLoading(false);
		});

		return () => subscription.unsubscribe();
	}, []);

	const checkAdminStatus = async (userId: string | undefined) => {
		console.log("Checking admin status for user:", userId);

		if (!userId) {
			console.log("No user ID provided, setting isAdmin to false");
			setIsAdmin(false);
			return;
		}

		try {
			const { data, error } = await supabase
				.from("admin_users")
				.select("*")
				.eq("id", userId)
				.single();

			if (error) {
				console.error("Error checking admin status:", error);
			}

			setIsAdmin(!!data);
		} catch (error) {
			console.error("Error checking admin status:", error);
			// If there's any error, assume user is not admin
			setIsAdmin(false);
		}
	};

	const signIn = async (email: string, password: string) => {
		console.log("AuthContext: signIn called with email:", email);

		const { data, error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		console.log("AuthContext: signIn response:", {
			data: !!data,
			error: !!error,
		});

		if (data?.user) {
			console.log("AuthContext: User found, checking admin status...");
			// Check admin status after successful login
			await checkAdminStatus(data.user.id);
		}

		return { error };
	};

	const signUp = async (email: string, password: string) => {
		const { error } = await supabase.auth.signUp({
			email,
			password,
		});
		return { error };
	};

	const signOut = async () => {
		await supabase.auth.signOut();
	};

	// console.log('AuthContext: user:', !!user, 'isAdmin:', isAdmin, 'loading:', loading)

	return (
		<AuthContext.Provider
			value={{
				user,
				session,
				loading,
				signIn,
				signUp,
				signOut,
				isAdmin,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
}
