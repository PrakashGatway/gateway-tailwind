"use client";

import React, { useRef, useEffect, useState } from "react";
import PageServices from "@/services/PageServices";
// import { useGlobal } from "@/hooks/AppStateContext";
import Image from "next/image";
import PhoneInput, { validateInternationalPhone } from "@/components/PhoneInput";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const fieldStyle = "w-full h-11 rounded-[10px] border-2 border-gray-300 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100";
const phoneStyle = "h-11 rounded-[10px] border-2 focus-within:border-red-500 focus-within:ring-red-100";

export default function CareerPage({careerPage:data,jobFormData}:any) {
  const router = useRouter();
  // const {careerPage:data,jobFormData} = useGlobal();

  const [jobData, setJobData] = useState<{ _id: string; jobTitle: string }[]>([]);
  const [pageTitle, setPageTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pageName, setPageName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [branch, setBranch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const fileInput = useRef<HTMLInputElement>(null);

  const section1Ref = useRef(null);

  // Update state when API data loads
  useEffect(() => {
    if (data?.page) {
      setPageTitle(data.page.pageTitle || "");
      setPageName(data.page.pageName || "");
      setDescription(data.page.description || "");
    }
    if (jobFormData?.jobs) {
      setJobData(jobFormData.jobs);
    }
  }, [data, jobFormData]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    if (selected && (!/\.(pdf|doc|docx)$/i.test(selected.name) || selected.size > 5 * 1024 * 1024)) {
      e.target.value = "";
      setFile(null);
      setFormErrors((old) => ({ ...old, file: "Upload a PDF, DOC or DOCX file up to 5 MB." }));
      return;
    }
    setFile(selected);
    setFormErrors((old) => ({ ...old, file: "" }));
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    const phoneValid = validateInternationalPhone(phone);
    if (phoneValid !== true) nextErrors.phone = phoneValid;
    if (!branch) nextErrors.branch = "Select a vacancy.";
    if (!file) nextErrors.file = "Upload your CV.";
    setFormErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("mobileNo", phone);
      formData.append("type", "resume");
      formData.append("eduInterest", branch);
      if (!file) return;
      formData.append("file", file);

      const createJob = await PageServices.createForme(formData);
      if (createJob.status === "success") {
        setName("");
        setEmail("");
        setPhone("");
        setBranch("");
        setFile(null);
        if (fileInput.current) fileInput.current.value = "";
        router.push("/thank-you");
      } else {
        setFormErrors({ submit: createJob.message || "Could not submit your application. Please try again." });
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setFormErrors({ submit: "Submission failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>

      {/* ====== Hero Section ====== */}
      <section className="bg-[#f3e8ff]">
        <div className="px-4 min-h-[40vh] max-w-7xl mx-auto">
          <div className="text-center mx-auto max-w-4xl pt-32 pb-8">
            <h1 className="text-3xl lg:text-[2.6rem] font-bold text-gray-900 mb-6">
              Join Our <span className="text-gradient">Team</span>
            </h1>
            <p className=" text-gray-600 leading-relaxed">
              Be part of a dynamic team that helps students achieve their study abroad dreams. Explore exciting career
              opportunities with Gateway Abroad Education.
            </p>
          </div>
        </div>
      </section>

      {/* ====== About Us Sections ====== */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          {/* Culture of Success */}
          <div className="flex flex-col md:flex-row items-center mb-12 gap-8">
            <div className="w-full md:w-5/12 mb-6 md:mb-0">
              <Image
                src="/img/career-img-new-1.jpeg"
                alt="Culture of Success"
                width={500}
                height={350}
                className="w-full rounded-2xl shadow-lg"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-7/12">
              <div className="ps-1">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Culture of Success at <br />Gateway Abroad
                </h2>
                <p className="text-gray-700 text-base  leading-relaxed text-justify">
                  {pageTitle ? pageTitle : "We support the empowerment of everyone in our community. Join us if you enjoy exploring and want to learn more about schooling outside of India. We are seeking people who are ready to make a move to promote high-quality education. We are a group of driven and career-oriented people that are eager to develop by cooperating in a welcoming and goal- oriented environment. Gateway Abroad is spread across eight branches in India. Join us right away if you're seeking for a dynamic and welcoming environment that supports your growth."}
                </p>
              </div>
            </div>
          </div>

          <hr className="my-12 border-gray-200" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-7/12 order-2 md:order-1">
              <div className="pe-3">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Working with Gateway Abroad
                </h2>
                <p className="text-gray-700 text-base  leading-relaxed text-justify mb-4">
                  {description ? description : "In a relatively short period of time, Gateway Abroad has assembled such a strong team. Staff members that are committed and diligent have made this possible. We make an effort to encourage and reward personnel on a regular basis. After all, what good is labour without praise? We seek people who can contribute to our team with innovative ideas and effectively interact with clients."}
                </p>
                <p className="text-gray-700 text-base  leading-relaxed text-justify">
                  Join us immediately if you're looking for opportunities to improve your talents and have excellent communication skills.
                </p>
              </div>
            </div>
            <div className="w-full md:w-5/12 order-1 md:order-2 shadow-lg rounded-2xl shadow-gray-200">
              <Image 
                src="/img/career-img-new-2.jpeg" 
                alt="Working with Gateway Abroad" 
                width={500}
                height={350}
                className="w-full rounded-2xl shadow-lg" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====== Vacancies Section ====== */}
      <section className="py-16 bg-[linear-gradient(180deg,rgba(188,140,252,0.2),rgba(215,22,53,0.2))]">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">Vacancies</h2>
          <div className="pt-4">
            <div className="flex flex-wrap justify-center gap-6">
             {[...jobData]
  .reverse()
  .map((job) => (
    <div
      key={job._id}
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm"
    >
      <div className="p-6">
        <h4 className="text-xl font-bold text-gray-900 mb-2">
          {job.jobTitle}
        </h4>

        <h6 className="text-[#666276] text-base font-medium pt-2">
          No. of Vacancy: {job.vacancy}
        </h6>

        <h6 className="text-[#666276] text-base font-medium pt-2 mb-4">
          Location: {job.location}
        </h6>

        <div className="max-h-[21rem] overflow-y-auto overflow-x-hidden mb-4 pe-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
          <div
            className="text-[14px] leading-[20px] mb-2 break-words [&_p]:mb-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1 [&_strong]:font-semibold"
            dangerouslySetInnerHTML={{
              __html: job.jobShortDescription,
            }}
          />

          <div
            className="text-gray-700 text-sm break-words [&_p]:mb-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1 [&_strong]:font-semibold"
            dangerouslySetInnerHTML={{
              __html: job.jobDescription,
            }}
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="rounded bg-[#fbe7ea] px-3 py-1 text-sm font-medium text-[#455A64]">
              {job.jobType}
            </span>

            <span className="rounded bg-[#fbe7ea] px-3 py-1 text-sm font-medium text-[#455A64]">
              {job.jobExp} Year
            </span>

            <span className="rounded bg-[#fbe7ea] px-3 py-1 text-sm font-medium text-[#455A64]">
              {job.jobLevel} Level
            </span>
          </div>

          <div className="text-center">
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center mx-auto"
              onClick={() =>
                section1Ref.current.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Apply Now
              <span className="ml-2">
                <i className="fa fa-paper-plane"></i>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  ))}
            </div>
          </div>
        </div>
      </section>

    {/* ====== Career Form Section ====== */}
<section className="py-16 bg-[#EFECF3]" ref={section1Ref}>
  <div className="container mx-auto px-4">
    <div className="flex flex-col lg:flex-row items-center gap-8">
      <div className="w-full lg:w-7/12">
        <div>
          <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold text-gray-900 mb-6">
            Boost Your Career! Find the Perfect <br />Role with Gateway Abroad
          </h2>
          <div className="mt-8">
            <img src="img/career-form-img.svg" alt="Career Form" className="w-full max-w-md" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="w-full lg:w-5/12">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <form data-track-form="Career application" className="space-y-6" onSubmit={handleUpdate}>
            {/* Name Field */}
            <div>
        
              <input 
                type="text" 
                name="name" 
                aria-label="Full name"
                autoComplete="name"
                value={name}
                className={fieldStyle}
                onChange={(e) => setName(e.target.value)} 
                placeholder="Name" 
              />
              {formErrors.name && <p role="alert" className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
            </div>

            {/* Email Field */}
            <div>
             
              <input 
                type="email" 
                name="email" 
                aria-label="Email address"
                autoComplete="email"
                value={email}
                className={fieldStyle}
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Email" 
              />
              {formErrors.email && <p role="alert" className="mt-1 text-xs text-red-600">{formErrors.email}</p>}
            </div>

            {/* Phone Field */}
            <div>
              
              <PhoneInput className={phoneStyle} name="phone" value={phone} onChange={setPhone} invalid={!!formErrors.phone} />
              {formErrors.phone && <p role="alert" className="mt-1 text-xs text-red-600">{formErrors.phone}</p>}
            </div>

            {/* Vacancies Select */}
            <div>
              
              <select 
                name="course"
                aria-label="Select vacancy"
                className={fieldStyle}
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              >
                <option value="" className="text-gray-500"> Select Vacancy</option>
                {jobData.map((job) => (
                  <option key={job._id} value={job.jobTitle} className="text-gray-900">{job.jobTitle}</option>
                ))}
              </select>
              {formErrors.branch && <p role="alert" className="mt-1 text-xs text-red-600">{formErrors.branch}</p>}
            </div>

            {/* CV Upload */}
            <div>
              
              <div className="border-2  border-gray-300 rounded-lg p-6 text-center hover:border-red-400 transition-colors duration-300 bg-gray-50">
                <label className="cursor-pointer flex flex-col items-center">
                  <img src="img/upload-img.svg" className="w-12 h-[4rem] " alt="Upload" loading="lazy" />
                  <span className="text-gray-600 font-medium">
                    {file ? file.name : "upload your CV Here"}
                  </span>
                  <input 
                    className="hidden" 
                    onChange={handleFileChange} 
                    id="FileInput" 
                    name="booking_attachment" 
                    type="file" 
                    ref={fileInput}
                    accept=".pdf,.doc,.docx"
                  />
                </label>
              </div>
              <p className="mt-1 text-xs text-gray-500">PDF, DOC or DOCX, up to 5 MB.</p>
              {formErrors.file && <p role="alert" className="mt-1 text-xs text-red-600">{formErrors.file}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit" 
              disabled={submitting}
              aria-busy={submitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-bold text-lg transition-colors duration-300 mt-4"
            >
              {submitting ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Submitting...</span> : "SUBMIT"}
            </button>
            {formErrors.submit && <p role="alert" className="text-sm text-red-600">{formErrors.submit}</p>}
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
     
       {/* ====== Counselling Session Section ====== */}
<section className="py-12 md:py-16 bg-white">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="bg-[#fbe7ea] rounded-2xl sm:rounded-[24px] shadow-lg mx-auto w-full max-w-[1127px]">
      {/* Content container with specific padding */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
          <div className="w-full lg:w-[48%]">
            <div className="text-center lg:text-left pl-[17px]">
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-[36px] font-bold mb-4 text-[#D71635] lg:leading-[37px]">
                Ace Your Test Preparation with Expert Mentors
              </h2>
              <p className="text-base  lg:text-[18px] mb-4 sm:mb-6 text-[#666276]">
                Get personalized coaching, proven strategies, and comprehensive study materials to achieve your target score.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-[#d71635] text-white px-6 sm:px-8 lg:px-10 py-2 sm:py-3 rounded-3xl text-sm sm:text-base font-bold shadow-[0_0_8px_0_rgba(0,0,0,0.2)] hover:bg-[#b5122b] transition-all duration-300"
              >
                Contact us
              </a>
            </div>
          </div>
          <div className="w-full lg:w-[38%]">
            <div className="flex justify-center">
              <img
                src="img/counselling-session.svg"
                alt="Counselling Session"
                className="w-full max-w-xs sm:max-w-sm lg:max-w-[25rem]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
