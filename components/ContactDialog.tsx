"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Send, X } from "lucide-react";
import axiosInstance from "@/services/axiosInstance";

const NEWSLETTER_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_PATTERN = /^\d{10,15}$/;

export default function ContactDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register: registerContact, handleSubmit: handleSubmitContact, formState: { errors: contactErrors }, reset: resetContactForm } = useForm({
    defaultValues: { name: "", email: "", mobile: "", city: "", message: "" },
  });
  const closeModal = useCallback(() => onClose(), [onClose]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") closeModal(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeModal]);
  const handleContactSubmit = async (formData: { name: string; email: string; mobile: string; city: string; message: string }) => {
    const { name, email, mobile, city, message } = formData;
    try {
      setLoading(true);
      const rawSource = new URLSearchParams(window.location.search).get("utm_source")?.toLowerCase() || "website";
      const response = await axiosInstance.post("/leads", {
        fullName: name, email, phone: mobile, source: rawSource, coursePreference: "unfilled",
        countryOfResidence: city, extraDetails: { message, type: "contact" },
      });
      if (response.data.success) {
        resetContactForm();
        closeModal();
        router.push("/thank-you");
      } else console.error("Contact form submission failed:", response.data);
    } catch (error) { console.error("Error submitting contact form:", error); }
    finally { setLoading(false); }
  };
  return (
    <>
      {/* Modal */}
      {(
        <div className="fixed inset-0 z-[9999] modal-overlay" role="presentation">
          <div
            className="fixed inset-0 bg-[#182235]/60 backdrop-blur-[5px]"
            onClick={closeModal}
          />

          <div className="fixed inset-0 flex items-start lg:items-center justify-center overflow-y-auto p-3 sm:p-6 lg:p-8">
            <div className="relative my-auto w-full max-w-[1040px]">
              <form data-track-form="Get in touch consultation" onSubmit={handleSubmitContact(handleContactSubmit)}>
                <div role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" className="relative grid max-h-[calc(100vh-24px)] overflow-y-auto rounded-[28px] bg-white shadow-[0_30px_90px_rgba(15,23,42,0.3)] sm:max-h-[calc(100vh-48px)] lg:grid-cols-[42%_58%] lg:overflow-hidden lg:rounded-[32px]">
                  <aside className="relative hidden min-h-[570px] overflow-hidden bg-[#fff4f5] px-9 pb-7 pt-9 lg:block xl:px-10">
                    <div className="pointer-events-none absolute -right-24 -top-[12%] h-[125%] w-36 rounded-[50%] bg-white" />
                    <div className="relative z-10 max-w-[365px]">
                      <h2 className="text-[30px] font-bold leading-[1.16] tracking-tight text-[#25252d] xl:text-[33px]">
                        Guidance for Your <span className="block text-[#d71635]">Global Future</span>
                      </h2>
                      <div className="mt-8 space-y-5">
                        <div className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#d71635]" /><div><p className="text-base font-semibold text-[#25252d]">16+ Years of Guidance</p><p className="mt-1 text-sm leading-5 text-[#5b6472]">Helping students turn study abroad goals into real opportunities.</p></div></div>
                        <div className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#d71635]" /><div><p className="text-base font-semibold text-[#25252d]">Support at Every Step</p><p className="mt-1 text-sm leading-5 text-[#5b6472]">Personalized help from course choices to admissions and visas.</p></div></div>
                        <div className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#d71635]" /><div><p className="text-base font-semibold text-[#25252d]">450+ University Partners</p><p className="mt-1 text-sm leading-5 text-[#5b6472]">Explore the right university and program for your future.</p></div></div>
                      </div>
                    </div>
                    <img src="/img/career-form-img.svg" alt="Student planning a study abroad journey" className="pointer-events-none absolute bottom-0 left-7 h-[115px] w-auto object-contain xl:left-10" />
                  </aside>
                  <div className="min-w-0 bg-white lg:max-h-[calc(100vh-64px)] lg:overflow-y-auto">
                  {/* Header */}
                  <div className="relative px-6 pb-1 pt-6 sm:px-8 lg:px-10 lg:pt-8">
                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-[#d71635] lg:hidden">Get in touch</p>
                        <h2 id="contact-modal-title" className="text-2xl font-bold leading-tight tracking-tight text-[#25252d] sm:text-[29px] lg:text-[30px]">
                          Book Your Free Consultation
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={closeModal}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-slate-600 transition-colors hover:bg-[#ffe8ec] hover:text-[#d71635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d71635]"
                        aria-label="Close modal"
                      >
                        <X className="h-5 w-5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="relative px-6 pb-6 pt-3 sm:px-8 lg:px-10 lg:pb-7">
                    <div className="relative grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                      {/* Name Field */}
                      <div className="relative group order-1">
                        <div className="relative">
                          <label className="flex items-center mb-1.5 ml-1">
                            <svg
                              className="w-3.5 h-3.5 text-[#d71635] mr-1.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-sm font-medium text-[#343943]">
                              Full Name <span className="text-[#d71635]">*</span>
                            </span>
                          </label>
                          <input
                            type="text"
                            {...registerContact("name", {
                              required: "Name is required",
                            })}
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400 ${
                              contactErrors.name
                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-gray-200 focus:border-[#d71635] focus:ring-2 focus:ring-[#d71635]/20"
                            }`}
                            placeholder="John Doe"
                            aria-label="Full name"
                          />
                          {contactErrors.name && (
                            <div className="mt-1 ml-1 text-red-500 text-xs flex items-center" role="alert">
                              <svg
                                className="w-3 h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {contactErrors.name.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Email Field */}
                      <div className="relative group order-3 sm:col-span-2">
                        <div className="relative">
                          <label className="flex items-center mb-1.5 ml-1">
                            <svg
                              className="w-3.5 h-3.5 text-[#d71635] mr-1.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            <span className="text-sm font-medium text-[#343943]">
                              Email Address <span className="text-[#d71635]">*</span>
                            </span>
                          </label>
                          <input
                            type="email"
                            {...registerContact("email", {
                              required: "Email is required",
                              pattern: {
                                value: NEWSLETTER_EMAIL_PATTERN,
                                message: "Invalid email",
                              },
                            })}
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400 ${
                              contactErrors.email
                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-gray-200 focus:border-[#d71635] focus:ring-2 focus:ring-[#d71635]/20"
                            }`}
                            placeholder="john@example.com"
                            aria-label="Email address"
                          />
                          {contactErrors.email && (
                            <div className="mt-1 ml-1 text-red-500 text-xs flex items-center" role="alert">
                              <svg
                                className="w-3 h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {contactErrors.email.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Mobile Field */}
                      <div className="relative group order-2">
                        <div className="relative">
                          <label className="flex items-center mb-1.5 ml-1">
                            <svg
                              className="w-3.5 h-3.5 text-[#d71635] mr-1.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            <span className="text-sm font-medium text-[#343943]">
                              Mobile Number <span className="text-[#d71635]">*</span>
                            </span>
                          </label>
                          <input
                            type="tel"
                            {...registerContact("mobile", {
                              required: "Mobile is required",
                              pattern: {
                                value: MOBILE_PATTERN,
                                message: "Invalid number",
                              },
                            })}
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400 ${
                              contactErrors.mobile
                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-gray-200 focus:border-[#d71635] focus:ring-2 focus:ring-[#d71635]/20"
                            }`}
                            placeholder="9876543210"
                            aria-label="Mobile number"
                          />
                          {contactErrors.mobile && (
                            <div className="mt-1 ml-1 text-red-500 text-xs flex items-center" role="alert">
                              <svg
                                className="w-3 h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {contactErrors.mobile.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* City Field */}
                      <div className="relative group order-4 sm:col-span-2">
                        <div className="relative">
                          <label className="flex items-center mb-1.5 ml-1">
                            <svg
                              className="w-3.5 h-3.5 text-[#d71635] mr-1.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-sm font-medium text-[#343943]">
                              City <span className="text-[#d71635]">*</span>
                            </span>
                          </label>
                          <input
                            type="text"
                            {...registerContact("city", {
                              required: "City is required",
                            })}
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400 ${
                              contactErrors.city
                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-gray-200 focus:border-[#d71635] focus:ring-2 focus:ring-[#d71635]/20"
                            }`}
                            placeholder="New Delhi"
                            aria-label="City"
                          />
                          {contactErrors.city && (
                            <div className="mt-1 ml-1 text-red-500 text-xs flex items-center" role="alert">
                              <svg
                                className="w-3 h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {contactErrors.city.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Message Field */}
                      <div className="relative group order-5 sm:col-span-2">
                        <div className="relative">
                          <label className="flex items-center mb-1.5 ml-1">
                            <svg
                              className="w-3.5 h-3.5 text-[#d71635] mr-1.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-sm font-medium text-[#343943]">
                              Your Message
                            </span>
                          </label>
                          <textarea
                            {...registerContact("message")}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#d71635] focus:ring-2 focus:ring-[#d71635]/20 transition-all duration-300 text-gray-900 placeholder-gray-400 resize-none"
                            rows="2"
                            placeholder="Tell us about your requirements..."
                            aria-label="Your message"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="order-6 mt-1 sm:col-span-2">
                        <button
                          type="submit"
                          disabled={loading}
                          className={`group flex min-h-12 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#d71635] to-[#b8122a] px-6 py-3 text-base font-bold text-white shadow-[0_12px_24px_rgba(215,22,53,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#c61331] hover:to-[#a81027] hover:shadow-[0_16px_30px_rgba(215,22,53,0.3)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d71635]/30 ${
                            loading ? "opacity-70 cursor-not-allowed" : ""
                          }`}
                          aria-label="Book free consultation"
                        >
                          <div className="relative z-10 flex items-center justify-center gap-3">
                            {loading ? (
                              <>
                                <svg
                                  className="animate-spin h-4 w-4 text-white"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  />
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                  />
                                </svg>
                                <span>Submitting...</span>
                              </>
                            ) : (
                              <>
                                <span>Book Free Consultation</span>
                                <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                              </>
                            )}
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
