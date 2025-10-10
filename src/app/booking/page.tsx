"use client";

import { useState } from "react";
//import { FetchBookingById } from "@/supabase/fetchBooking";
import { checkConsul } from "@/lib/supabase/checkConsultation";
export default function BookingTracker() {
  const [bookingId, setBookingId] = useState("");
  const [result, setResult] = useState<{ success: boolean; name?: string; email?: string; consultationType?: string; preferredData?: string; preferredTime?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await checkConsul(bookingId);
    setResult(res);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-3">Track Your Booking</h2>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Booking ID"
          value={bookingId}
          onChange={(e) => setBookingId(e.target.value)}
          className="border p-2 flex-grow rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded">
          Track
        </button>
      </form>

      {result && result.success && (
        <div className="mt-4 border p-3 rounded bg-gray-50">
          <p>
            <strong>Name:</strong> {result.name}
          </p>
          <p>
            <strong>Email:</strong> {result.email}
          </p>
          <p>
            <strong>Type:</strong> {result.consultationType}
          </p>
          <p>
            <strong>Date:</strong> {result.preferredData}
          </p>
          <p>
            <strong>Time:</strong> {result.preferredTime}
          </p>
        </div>
      )}

      {result && !result.success && (
        <p className="text-red-500 mt-3">Booking not found.</p>
      )}
    </div>
  );
}
