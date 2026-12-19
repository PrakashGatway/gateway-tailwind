"use client";
import { useForm } from "react-hook-form";
import FormPhoneInput from "@/components/FormPhoneInput";
import axiosInstance from "@/services/axiosInstance";

// The partner form is below the fold; load its dialog only after submission.
const showPartnerAlert = async (title, text, icon: "success" | "error") => {
  const { default: Swal } = await import("sweetalert2");
  return Swal.fire({ title, text, icon });
};

export default function PartnerModal() {
  const {
    register: registerPartner,
    control: partnerControl,
    handleSubmit: handleSubmitPartner,
    formState: { errors: partnerErrors },
    reset: resetPartnerForm,
  } = useForm({
    defaultValues: {
      name: "",
      lastName: "",
      email: "",
      mobile: "",
      whatsappNo: "",
      age: "",
      city: "",
      occupation: "",
      adress: "", // Note: Typo in state name 'adress' kept for consistency with original logic
      howDidyouKnow: "",
      qualifications: "",
      query: "",
    },
  });

  const handleUpdate2 = async (data) => {
    const {
      name,
      lastName,
      email,
      mobile,
      whatsappNo,
      age,
      city,
      occupation,
      adress,
      howDidyouKnow,
      qualifications,
      query,
    } = data;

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
      const response = await axiosInstance.post("/leads", {
        fullName: `${name} ${lastName}`,
        email,
        phone: mobile,
        city,

        source: finalSource,

        coursePreference: "partnerForm",

        extraDetails: {
          whatsappNo,
          age,
          occupation,
          adress,
          qualification: qualifications,
          message: query,
          howDidyouKnow,
          utmSource: rawSource,
          type: "partner",
        },
      });

      if (response?.data?.success || response?.status === 200) {
        resetPartnerForm();

        const modalEl = document.getElementById("partnerModal");
        if (modalEl?.open) modalEl.close();
        document.body.style.overflow = "auto";

        await showPartnerAlert("Success", "Thanks for your submission!", "success");
      } else {
        await showPartnerAlert("Error", "Something went wrong. Please try again.", "error");
      }
    } catch (error) {
      console.error("Partner form error:", error);
      await showPartnerAlert("Error", "An error occurred. Please try again later.", "error");
    }
  };

  return (
    <>
      {/* Partner Modal */}
      <dialog
        id="partnerModal"
        className="modal modal-bottom sm:modal-middle
          backdrop:bg-black/50 backdrop:backdrop-blur-sm
          px-3 sm:px-6 mx-auto p-4 rounded-[10px] modal-bottom sm:modal-middle"
      >
        <div className="modal-box max-w-4xl">
          <div className="modal-header mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Partner</h3>
            <form data-no-track method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>
          </div>

          <div className="modal-body max-h-[70vh] px-2 overflow-y-auto">
            <div className="get-in-touch-form">
              <form
                data-track-form="Partner enquiry"
                onSubmit={handleSubmitPartner(handleUpdate2)}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
                  {/* First Name */}
                  <div>
                    <input
                      type="text"
                      {...registerPartner("name", {
                        required: "First Name is required",
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        partnerErrors.name
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="First Name"
                    />
                    {partnerErrors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {partnerErrors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <input
                      type="text"
                      {...registerPartner("lastName", {
                        required: "Last Name is required",
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        partnerErrors.lastName
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="Last Name"
                    />
                    {partnerErrors.lastName && (
                      <p className="text-red-500 text-sm mt-1">
                        {partnerErrors.lastName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      {...registerPartner("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid email address",
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        partnerErrors.email
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="Email"
                    />
                    {partnerErrors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {partnerErrors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Mobile No. */}
                  <div>
                    <FormPhoneInput control={partnerControl} name="mobile" placeholder="Mobile No." />
                  </div>

                  {/* WhatsApp No. */}
                  <div>
                    <FormPhoneInput control={partnerControl} name="whatsappNo" optional placeholder="WhatsApp No." />
                  </div>

                  {/* Age */}
                  <div>
                    <input
                      type="number"
                      {...registerPartner("age", { min: 0, max: 120 })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Age"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <input
                      type="text"
                      {...registerPartner("city", {
                        required: "City is required",
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        partnerErrors.city
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="City"
                    />
                    {partnerErrors.city && (
                      <p className="text-red-500 text-sm mt-1">
                        {partnerErrors.city.message}
                      </p>
                    )}
                  </div>

                  {/* Occupation */}
                  <div>
                    <input
                      type="text"
                      {...registerPartner("occupation", {
                        required: "Occupation is required",
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        partnerErrors.occupation
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="What is your current Occupation?"
                    />
                    {partnerErrors.occupation && (
                      <p className="text-red-500 text-sm mt-1">
                        {partnerErrors.occupation.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Address - Full Width */}
                <div>
                  <textarea
                    {...registerPartner("adress", {
                      required: "Address is required",
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${
                      partnerErrors.adress
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    rows={3}
                    placeholder="Your Address"
                  />
                  {partnerErrors.adress && (
                    <p className="text-red-500 text-sm mt-1">
                      {partnerErrors.adress.message}
                    </p>
                  )}
                </div>

                {/* How did you know about us - Full Width */}
                <div>
                  <select
                    {...registerPartner("howDidyouKnow", {
                      required: "Please select how you know about us",
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      partnerErrors.howDidyouKnow
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">
                      did you come to know about Gateway Abroad?
                    </option>
                    <option value="google">Google Ad</option>
                    <option value="facebook">Facebook Ad</option>
                    <option value="email">Email Campaign</option>
                    <option value="sms">SMS Campaign</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="linkedin">Linkedin</option>
                    <option value="reference">Reference</option>
                    <option value="newspaper">Newspaper</option>
                    <option value="website">Website</option>
                    <option value="call">Call</option>
                    <option value="instagram">Instagram</option>
                    <option value="other">Other</option>
                  </select>
                  {partnerErrors.howDidyouKnow && (
                    <p className="text-red-500 text-sm mt-1">
                      {partnerErrors.howDidyouKnow.message}
                    </p>
                  )}
                </div>

                {/* Qualifications - Full Width */}
                <div>
                  <textarea
                    {...registerPartner("qualifications", {
                      required: "Qualifications are required",
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${
                      partnerErrors.qualifications
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    rows={3}
                    placeholder="What are your Educational Qualifications?"
                  />
                  {partnerErrors.qualifications && (
                    <p className="text-red-500 text-sm mt-1">
                      {partnerErrors.qualifications.message}
                    </p>
                  )}
                </div>

                {/* Introduction - Full Width */}
                <div>
                  <textarea
                    {...registerPartner("query", {
                      required: "Introduction is required",
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${
                      partnerErrors.query ? "border-red-500" : "border-gray-300"
                    }`}
                    rows={3}
                    placeholder="Please provide a Brief Introduction about yourself"
                  />
                  {partnerErrors.query && (
                    <p className="text-red-500 text-sm mt-1">
                      {partnerErrors.query.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-purple-600  text-white py-3 px-6 rounded-lg font-semibold "
                >
                  SUBMIT
                </button>
              </form>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
