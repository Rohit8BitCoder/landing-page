import { supabase } from "./client";

interface ContactFormData {
	name: string;
	email: string;
	consultation_type: string;
	preferred_date?: string;
	preferred_time?: string;
	message?: string;
}

export async function SubmitContactForm(formData: ContactFormData) {
	try {
		const { data, error } = await supabase
			.from("bookings")
			.insert([formData])
			.select("id")
			.single();

		if (error) throw error;

		return { success: true, data };
	} catch (err) {
		console.error("Supabase insert error:", err);
		return { success: false, error: err };
	}
}

// Keep the old function for backward compatibility
interface BookingFormData {
	name: string;
	email: string;
	consultationType: string;
	preferredData: string;
	preferredTime: string;
}

export async function SubmitBookingForm(formData: BookingFormData) {
	try {
		// Map the old structure to the new structure
		const contactData: ContactFormData = {
			name: formData.name,
			email: formData.email,
			consultation_type: formData.consultationType,
			preferred_date: formData.preferredData,
			preferred_time: formData.preferredTime,
		};

		const { data, error } = await supabase
			.from("bookings")
			.insert([contactData])
			.select("id")
			.single();

		if (error) throw error;

		return { success: true, data };
	} catch (err) {
		console.log("Supabase insert error:", err);
		return { success: false, error: err };
	}
}
