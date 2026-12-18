"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronRight, ChevronLeft, Check, Loader2, User, MapPin, Calendar, GraduationCap } from "lucide-react"
import PageServices from "@/services/PageServices"
import Swal from 'sweetalert2'
import axiosInstance from "@/services/axiosInstance"
import { studyCountries, studyCountryFromSlug } from "@/lib/lead-form-options"
import FormPhoneInput from "@/components/FormPhoneInput"

const steps = ["course", "country", "intake", "details"]
const courses = ["UG", "PG", "PHD"]
const intakes = ["Jan 2026", "May 2026", "September", "Nov 2026"]

const stepIcons = [GraduationCap, MapPin, Calendar, User]

export default function EnhancedMultiStepForm({ country }: { country?: string }) {
  const [step, setStep] = useState(0)
  const selectedCountry = studyCountryFromSlug(country)
  const countries = Array.from(new Set([...studyCountries, ...(selectedCountry ? [selectedCountry] : [])]))
  const {
    register,
    control,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<Record<string, string>>({ mode: "onChange", defaultValues: { country: selectedCountry } })

  useEffect(() => {
    if (selectedCountry) setValue("country", selectedCountry)
  }, [selectedCountry, setValue])

  const onNext = async () => {
    const valid = await trigger()
    if (valid) setStep((prev) => prev + 1)
  }

  const onBack = () => setStep((prev) => prev - 1)

  const onSubmit = async (data: any) => {


     const rawSource =
    new URLSearchParams(window.location.search)
      .get("utm_source")
      ?.toLowerCase() || "website";


  let finalSource = "website";

  if (["google", "googleads", "adwords"].includes(rawSource)) {
    finalSource = "googleAds";
  } else if (["meta", "instagram", "ig", "facebookads"].includes(rawSource)) {
    finalSource = "facebook";
  } else if (rawSource === "facebook") {
    finalSource = "facebook";
  }


  try {
    const payload = {
      fullName: data.name,            
      email: data.email,
      phone: data.mobile,
      source: rawSource,
      coursePreference: data.course || "studyPreference",

      city: data.city,

      extraDetails: {
        preferredCountry: data.country,
        intake: data.intake,
        program: data.course,
        grade: null,
        type: "study-preference",
      },
    };
     

    const response = await axiosInstance.post("/leads", payload);

    if (response?.data?.success) {
      Swal.fire({
        title: "Thank You",
        text: response.data.message || "Your preferences have been submitted successfully.",
        icon: "success",
      });

      reset({ country: selectedCountry });
      setStep(0);
    } else {
      Swal.fire({
        title: "Error",
        text: "Something went wrong. Please try again.",
        icon: "error",
      });
    }
  } catch (error) {
    console.error("Study preference lead error:", error);

    Swal.fire({
      title: "Error",
      text: "An error occurred. Please try again later.",
      icon: "error",
    });
  }
};


  return (
    <section className="relative bg-white py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h3 className="text-xl sm:text-2xl lg:text-3xl !text-gray-800 mx-auto font-semibold !text-center mb-8">
          Let's calculate your chances of getting into your dream University
        </h3>

        {/* Main Form Container */}
        <div className=" border border-[#d51435] relative mx-auto w-full rounded-xl sm:rounded-2xl lg:rounded-3xl border border-white/30 overflow-hidden px-4 sm:px-6 lg:px-8 pt-6">
           <div className="absolute top-0 left-0 z-20 hidden xl:bloack">
  <div className="inline-flex items-center px-5 py-2.5 bg-[#fbbf24] text-gray-900 rounded-tl-3xl rounded-br-3xl shadow-md font-semibold text-lg">
    Start Your Journey
  </div>
</div>

          <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 sm:gap-4 items-center relative">
            {/* Form Section - Full width on mobile/tablet, 4 cols on desktop */}
            <div className="lg:col-span-4">
              
              {/* Progress Steps */}
              <div className="mb-4">
                <div className="flex justify-center">
                  {steps.map((_, index) => {
                    const Icon = stepIcons[index]
                    return (
                      <div key={index} className="flex items-center">
                        {/* Step Circle */}
                        <motion.div
                          initial={false}
                          animate={{
                            scale: step === index ? 1.05 : 1,
                            backgroundColor: step >= index ? "#D71635" : "#D1D5DB",
                          }}
                          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold shadow-md ${
                            step >= index ? "bg-[#D71635]" : "bg-gray-300"
                          }`}
                        >
                          {step > index ? (
                            <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                          ) : (
                            <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                          )}
                        </motion.div>
                        
                        {/* Step Connector */}
                        {index < steps.length - 1 && (
                          <motion.div
                            initial={false}
                            animate={{
                              backgroundColor: step > index ? "#ec4848ff" : "#D1D5DB",
                            }}
                            className="w-4 sm:w-6 lg:w-8 h-1 mx-1 sm:mx-2 rounded-full"
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Form Content */}
              <div className="bg-white/0 rounded-xl sm:rounded-2xl p-4 sm:p-6 border-white/0">
                <form noValidate data-track-form="Study abroad enquiry"
                  data-track-fields={JSON.stringify({ course: watch("course"), country: watch("country"), intake: watch("intake") })}
                  onSubmit={(event) => {
                  if (step < steps.length - 1) {
                    event.preventDefault()
                    void onNext()
                  } else {
                    void handleSubmit(onSubmit)(event)
                  }
                }} className="space-y-4 sm:space-y-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      
                      {/* Step 1: Course Selection */}
                      {step === 0 && (
                        <div className="space-y-4">
                          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 !text-black text-center sm:text-left">
                            What is your desired academic course?
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                            {courses.map((course, index) => (
                              <motion.label
                                key={course}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`group relative p-3 sm:p-4 border-2 rounded-lg text-center cursor-pointer transition-all duration-200 ${
                                  watch("course") === course
                                    ? "bg-[#D71635] border-[#D71635] text-white shadow-lg"
                                    : "bg-white border-gray-300 hover:bg-gray-50 hover:shadow-md hover:border-gray-400"
                                }`}
                              >
                                <input
                                  type="radio"
                                  value={course}
                                  {...register("course", { required: "Please select a course" })}
                                  className="hidden"
                                />
                                <div className="font-medium text-sm sm:text-base lg:text-lg">{course}</div>
                              </motion.label>
                            ))}
                          </div>
                          {errors.course && (
                            <p className="text-red-600 text-sm text-center sm:text-left mt-2">
                              {errors.course.message as string}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Step 2: Country Selection */}
                      {step === 1 && (
                        <div className="space-y-4">
                          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 text-gray-800 text-center sm:text-left">
                            Which country do you want to go to?
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                            {countries.map((country, index) => (
                              <motion.label
                                key={country}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`group relative p-3 sm:p-4 border-2 rounded-lg text-center cursor-pointer transition-all duration-200 ${
                                  watch("country") === country
                                    ? "bg-[#D71635] border-[#D71635] text-white shadow-lg"
                                    : "bg-white border-gray-300 hover:bg-gray-50 hover:shadow-md hover:border-gray-400"
                                }`}
                              >
                                <input
                                  type="radio"
                                  value={country}
                                  {...register("country", { required: "Please select a country" })}
                                  className="hidden"
                                />
                                <div className="font-medium text-sm sm:text-base">{country}</div>
                              </motion.label>
                            ))}
                          </div>
                          {errors.country && (
                            <p className="text-red-600 text-sm text-center sm:text-left mt-2">
                              {errors.country.message as string}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Step 3: Intake Selection */}
                      {step === 2 && (
                        <div className="space-y-4">
                          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 text-gray-800 text-center sm:text-left">
                            Preferred Intake Month?
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {intakes.map((month, index) => (
                              <motion.label
                                key={month}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`group relative p-3 sm:p-4 border-2 rounded-lg text-center cursor-pointer transition-all duration-200 ${
                                  watch("intake") === month
                                    ? "bg-[#D71635] border-[#D71635] text-white shadow-lg"
                                    : "bg-white border-gray-300 hover:bg-gray-50 hover:shadow-md hover:border-gray-400"
                                }`}
                              >
                                <input
                                  type="radio"
                                  value={month}
                                  {...register("intake", { required: "Please select an intake month" })}
                                  className="hidden"
                                />
                                <div className="font-medium text-sm sm:text-base">{month}</div>
                              </motion.label>
                            ))}
                          </div>
                          {errors.intake && (
                            <p className="text-red-600 text-sm text-center sm:text-left mt-2">
                              {errors.intake.message as string}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Step 4: Personal Details */}
                      {step === 3 && (
                        <div className="">
                        
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            {[
                              {
                                name: "name",
                                label: "Full Name",
                                type: "text",
                                validation: { required: "Name is required" },
                                colSpan: ""
                              },
                              {
                                name: "city",
                                label: "City",
                                type: "text",
                                validation: { required: "City is required" },
                                colSpan: ""
                              },
                              {
                                name: "mobile",
                                label: "Mobile",
                                type: "tel",
                                validation: {},
                                colSpan: ""
                              },
                              {
                                name: "email",
                                label: "Email",
                                type: "email",
                                validation: {
                                  required: "Email is required",
                                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
                                },
                                colSpan: ""
                              },
                            ].map((field, index) => (
                              <motion.div
                                key={field.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className={field.colSpan}
                              >
                                <label className="block text-sm sm:text-base font-medium mb-1 sm:mb-2 text-gray-700">
                                  {field.label}
                                </label>
                                {field.name === "mobile" ? <FormPhoneInput control={control} name="mobile" /> : <input
                                  type={field.type}
                                  {...register(field.name, field.validation)}
                                  className="w-full p-3 sm:p-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#D71635] focus:ring-2 focus:ring-[#D71635]/20 transition-all duration-200 bg-white text-sm sm:text-base"
                                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                                />}
                                {field.name !== "mobile" && errors[field.name] && (
                                  <p className="text-red-600 text-xs sm:text-sm mt-1">
                                    {errors[field.name]?.message as string}
                                  </p>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className={`flex justify-between items-center   ${step === 3 ? "sm:pt-0" : "sm:pt-8" }`}>
                    {step > 0 ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={onBack}
                        className="flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200 text-sm sm:text-base font-medium"
                      >
                        <ChevronLeft className="w-4 h-4 mr-1 sm:mr-2" />
                        Back
                      </motion.button>
                    ) : (
                      <div></div>
                    )}

                    {step < steps.length - 1 ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={onNext}
                        className="flex items-center px-6 sm:px-8 py-2 sm:py-3 bg-[#D71635] text-white rounded-lg hover:bg-[#c11430] transition-colors duration-200 text-sm sm:text-base font-medium ml-auto"
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-1 sm:ml-2" />
                      </motion.button>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="flex items-center gap-2 px-6 sm:px-8 py-2 sm:py-3 bg-[#D71635] text-white rounded-lg hover:bg-[#c11430] transition-colors duration-200 text-sm sm:text-base font-medium ml-auto disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : <>Submit <Check className="h-4 w-4" /></>}
                      </motion.button>
                    )}
                  </div>
                </form>
              </div>
            </div>
         

            {/* Image Section - Hidden on mobile & tablet, shown on desktop */}
            <div className="lg:col-span-2 hidden lg:flex justify-center relative xl:block">
              <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                <div className="w-48 h-48 bg-white opacity-20 blur-2xl rounded-full"></div>
              </div>

              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1.3 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                src="/img/study-form.webp"
                alt="University Illustration"
                className="w-full max-w-[300px] s xl:max-w-[400px] h-full object-contain drop-shadow-xl relative z-10"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
