import { supabase } from "./client";

export const checkConsul = async (bookingId: string) => {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("booking_id", bookingId)
      .single();

    if (error) {
      console.error("fetch error", error.message);
      return { success: false, error };
    }
    console.log(data);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error };
  }
};
