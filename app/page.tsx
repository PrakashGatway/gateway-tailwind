import Index from "@/components/home/HomePage";
import { getHomePageContent, getHomePageData } from "@/lib/homepage-data";

export async function generateMetadata() {
  const pageContent = await getHomePageContent();

  return {
    metadataBase: new URL("https://www.gatewayabroadeducations.com"),
    title: pageContent?.metaTitle || "Default Study Abroad Title",
    description:
      pageContent?.metaDescription || "Default study abroad description.",
    openGraph: {
      title: pageContent?.metaTitle || "Study Abroad",
      description:
        pageContent?.metaDescription || "Learn about study abroad programs",
      images: [
        {
          url: "img/ga-logo.svg",
          width: 1200,
          height: 630,
          alt: pageContent?.metaTitle || "Study Abroad",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageContent?.metaTitle || "Study Abroad | Gateway Abroad",
      description: pageContent?.metaDescription || "Explore study abroad programs.",
      images: ["img/ga-logo.svg"],
    },
    robots: {
      index: true,
      follow: true,
    },
    keywords: pageContent?.keywords || "study abroad, international education",
    alternates: {
      canonical: pageContent?.canonicalUrl || "https://www.gatewayabroadeducations.com/",
    },
  };
}

export const revalidate = 60; // revalidate every minute

export default async function Home({ slug }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.gatewayabroadeducations.com/#organization",
    name: "Gateway Abroad Education",
    url: "https://www.gatewayabroadeducations.com/",
    logo: "https://api.gatewayabroadeducations.com/api/uploads/1766116981292-730003835.jpg",
    image:
      "https://api.gatewayabroadeducations.com/api/uploads/1766116981292-730003835.jpg",
    telephone: "+91-8302092630",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "105, First Floor, Geetanjali Tower, Ajmer Road, Civil Lines",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302006",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/Gatewayabroadjeducation1/",
      "https://www.instagram.com/gatewayabroadeducation",
      "https://www.linkedin.com/company/gateway-abroad-jaipur1",
    ],
  };

  const { homePage, course, testimonials, youtubeVideo, studentSlider, studentHome, faq, blogs } =
    await getHomePageData();

  if (!homePage) {
    return <div className="mx-auto max-w-7xl px-4 py-12"><p>Homepage content is temporarily unavailable. Please refresh to try again.</p></div>;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <Index
        homePage={homePage}
        course={course}
        testimonials={testimonials}
        youtubeVideo={youtubeVideo}
        studentSlider={studentSlider}
        studentHome={studentHome}
        faq={faq}
        blogs={blogs}
      />
    </>
  );
}
