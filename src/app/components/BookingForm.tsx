"use client";

import { useBookingForm } from "../hooks/useBookingForm";

export default function BookingForm() {
  const { formData, handleChange, handleSubmit, loading } = useBookingForm();

  return (
    <section className="w-full bg-[#E3E2E0] py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-red-500 font-bold mb-2">Book a Consultation</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Let’s plan your session
              </h2>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            <div className="sm:col-span-1">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Name
              </label>
              <input
                id="name"
                onChange={handleChange}
                placeholder="Your name"
                name="name"
                value={formData.name}
                className="w-full border border-gray-300 focus:border-black focus:ring-0 p-3 rounded-lg transition"
                required
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                onChange={handleChange}
                placeholder="you@example.com"
                name="email"
                type="email"
                value={formData.email}
                className="w-full border border-gray-300 focus:border-black focus:ring-0 p-3 rounded-lg transition"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="consultationType"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Consultation Type
              </label>
              <select
                id="consultationType"
                onChange={handleChange}
                name="consultationType"
                value={formData.consultationType}
                className="w-full border border-gray-300 focus:border-black focus:ring-0 p-3 rounded-lg transition bg-white"
              >
                <option>Business Strategy</option>
                <option>Financial Planning</option>
                <option>Marketing Consultation</option>
                <option>Operations Scaling</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="preferredData"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Preferred Date
              </label>
              <input
                id="preferredData"
                onChange={handleChange}
                name="preferredData"
                value={formData.preferredData}
                type="date"
                className="w-full border border-gray-300 focus:border-black focus:ring-0 p-3 rounded-lg transition"
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="preferredTime"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Preferred Time
              </label>
              <input
                id="preferredTime"
                onChange={handleChange}
                name="preferredTime"
                value={formData.preferredTime}
                type="time"
                className="w-full border border-gray-300 focus:border-black focus:ring-0 p-3 rounded-lg transition"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-lg transition disabled:opacity-60"
              >
                {loading ? "Booking..." : "Book Consultation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
