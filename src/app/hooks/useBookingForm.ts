import { useState } from "react";
import { SubmitBookingForm } from "@/lib/supabase/submitForm";

interface BookingFormData {
  name: string;
  email: string;
  consultationType: string;
  preferredData: string;
  preferredTime: string;
}

export function useBookingForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    consultationType: "Business Strategy",
    preferredData: "",
    preferredTime: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email) {
      alert("Name and Email are required.");
      return;
    }

    setLoading(true);

    const result = await SubmitBookingForm(formData);

    if (result.success) {
      alert("Booking successful!");
      setFormData({
        name: "",
        email: "",
        consultationType: "Business Strategy",
        preferredData: "",
        preferredTime: "",
      });
    } else {
      alert("Failed to save booking. Try again.");
    }

    setLoading(false);
  };

  return { formData, handleChange, handleSubmit, loading };
}

