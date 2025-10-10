"use client";

import React, {
	createContext,
	useContext,
	useEffect,
	useState,
	useCallback,
} from "react";
import { supabase } from "@/lib/supabase/client";

export interface ThemeSettings {
	id: number;
	primary_color: string;
	secondary_color: string;
	background_color: string;
	text_color: string;
	accent_color: string;
	created_at: string;
	updated_at: string;
}

interface ThemeContextType {
	theme: ThemeSettings | null;
	loading: boolean;
	updateTheme: (newTheme: Partial<ThemeSettings>) => Promise<void>;
	refreshTheme: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setTheme] = useState<ThemeSettings | null>(null);
	const [loading, setLoading] = useState(true);

	const fetchTheme = useCallback(async () => {
		try {
			const { data, error } = await supabase
				.from("theme_settings")
				.select("*")
				.order("created_at", { ascending: false })
				.limit(1)
				.single();

			if (error) {
				console.error("Error fetching theme:", error);
				return;
			}

			setTheme(data);
			applyThemeToDocument(data);
		} catch (error) {
			console.error("Error fetching theme:", error);
		} finally {
			setLoading(false);
		}
	}, []);

	const applyThemeToDocument = (themeData: ThemeSettings) => {
		const root = document.documentElement;
		root.style.setProperty("--primary-color", themeData.primary_color);
		root.style.setProperty("--secondary-color", themeData.secondary_color);
		root.style.setProperty("--background-color", themeData.background_color);
		root.style.setProperty("--text-color", themeData.text_color);
		root.style.setProperty("--accent-color", themeData.accent_color);
	};

	const updateTheme = async (newTheme: Partial<ThemeSettings>) => {
		if (!theme) return;

		try {
			const { data, error } = await supabase
				.from("theme_settings")
				.update(newTheme)
				.eq("id", theme.id)
				.select()
				.single();

			if (error) {
				console.error("Error updating theme:", error);
				return;
			}

			setTheme(data);
			applyThemeToDocument(data);
		} catch (error) {
			console.error("Error updating theme:", error);
		}
	};

	const refreshTheme = async () => {
		setLoading(true);
		await fetchTheme();
	};

	useEffect(() => {
		fetchTheme();
	}, [fetchTheme]);

	return (
		<ThemeContext.Provider
			value={{ theme, loading, updateTheme, refreshTheme }}
		>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
}
