import { supabase } from "./client";

interface BookingFormData {
  name: string;
  email: string;
  consultationType: string;
  preferredData: string;
  preferredTime: string;
}

export async function SubmitBookingForm(formData: BookingFormData) {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .insert([formData])
      .select("booking_id")
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (err) {
    console.error("Supabase insert error:", err);
    return { success: false, error: err };
  }
}
