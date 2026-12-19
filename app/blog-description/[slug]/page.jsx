import SingleBlogPage from "@/components/pages/blogDetail";
import { prepareBlogContent } from "@/lib/blog-content";
import { blogImageSource } from "@/lib/blog-image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getPublicStaticParams } from "@/lib/public-static-params";

export async function generateStaticParams() {
  const params = await getPublicStaticParams("/web/blogss/slugs", "slug");
  // These URLs have permanent redirects in next.config.mjs.
  const redirects = new Set(["study-abroad-consultants-in-mumbai", "leading-study-abroad-consultants-in-jaipur", "what_is_the_good_score_for_pte"]);
  return params.filter(({ slug }) => !redirects.has(slug.toLowerCase()));
}

const getBlogBySlug = cache(async (slug) => {
  const res = await fetch(`https://api.gatewayabroadeducations.com/api/v1/blog/${encodeURIComponent(slug)}`, {
    next: { revalidate: 10800 },
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Failed to fetch blog: ${res.status}`);
  const blog = (await res.json())?.data?.blog;
  // Unknown slugs can return HTTP 200 with an empty object.
  if (!blog || !(blog.Slug || blog._id)) notFound();
  return blog;
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seoData = await getBlogBySlug(slug);
  try {

    const defaultTitle = "Blog - Gateway Abroad | Study Abroad Tips & Updates";
    const defaultDescription = "Stay updated with the latest study abroad news, visa updates, test prep tips, and student success stories from Gateway Abroad.";
    const defaultImage = "https://www.gatewayabroadeducations.com/assets/img/ga-logo.svg";
    // Ensure status is a boolean; default to true when not provided
    const status = seoData?.Status === undefined ? true : Boolean(seoData?.Status);
    const title = seoData?.blogTitle || defaultTitle;
    const description = seoData?.descriptions || defaultDescription;
    const keywords = seoData?.keyword || "study abroad blog, IELTS tips, student visa updates, university admissions, abroad education news, Gateway Abroad blog";
    const ogImage = seoData?.image ? blogImageSource(seoData.image) : defaultImage;

    return {
      metadataBase: new URL('https://www.gatewayabroadeducations.com'),
      title: title,
      description: description,
      keywords: keywords,
      openGraph: {
        title: title,
        description: description,
        images: [ogImage],
        type: "article",
        site_name: "Gateway Abroad Education",
      },
      robots: {
        index: status ||  true,
        follow: status || true,
        maxImagePreview: "large",
        googleBot: {
          index: status || true,
          follow: status || true,
          maxImagePreview: "large",
        },
      },
      twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
        images: [ogImage],
      },
      alternates: {
        canonical: `https://www.gatewayabroadeducations.com/blog-description/${slug}`,
      }
    };

  } catch (error) {
    const fallbackTitle = "Blog Post - Gateway Abroad";
    const fallbackDescription = "Read insightful articles on studying abroad, test preparation, and visa guidance.";
    const fallbackImage = "https://www.gatewayabroadeducations.com/assets/img/ga-logo.svg";

    return {
      metadataBase: new URL('https://www.gatewayabroadeducations.com'),
      title: fallbackTitle,
      description: fallbackDescription,
      keywords: "study abroad blog, Gateway Abroad",
      openGraph: {
        title: fallbackTitle,
        description: fallbackDescription,
        images: [fallbackImage],
        type: "article",
        site_name: "Gateway Abroad Education",
      },
      twitter: {
        card: "summary_large_image",
        title: fallbackTitle,
        description: fallbackDescription,
        images: [fallbackImage],
      },
      alternates: {
        canonical: `https://www.gatewayabroadeducations.com/blog-description/${slug}`,
      }
    };
  }
}

export const revalidate = 10800;


export default async function SingleBlog({ params }) {
  const { slug } = await params;
  await getBlogBySlug(slug);

  try {
    // Fetch current blog data
    const [blogData, allBlogsRes] = await Promise.all([
      getBlogBySlug(slug),
      fetch("https://api.gatewayabroadeducations.com/api/v1/blog?limit=5", {
        next: { revalidate: 10800 },
      }),
    ]);


    if (!blogData) {
      throw new Error('Blog data not found');
    }
    
    // Fetch all blogs for similar blogs and navigation
    const allBlogsData = await allBlogsRes.json();
    const allBlogs = allBlogsData?.data?.blog || [];
    
    // Filter out current blog from all blogs
    const filteredBlogs = allBlogs.filter(blog => blog.Slug !== slug);
    
    // Find similar blogs (same category)
    const similarBlogs = filteredBlogs
    
    // Get adjacent blogs for navigation
    const sortedBlogs = [...filteredBlogs, blogData]
      .filter(blog => blog && blog.Slug)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const currentIndex = sortedBlogs.findIndex(blog => blog.Slug === slug);
    const adjacentBlogs = {
      prevBlog: sortedBlogs[currentIndex + 1] || null,
      nextBlog: sortedBlogs[currentIndex - 1] || null
    };
    
    // Sanitize blog content
    const { html: sanitizedContent, headings: tableOfContents } = prepareBlogContent(blogData?.blogDescription);
    
    return (
      <SingleBlogPage 
        blogData={blogData}
        allBlogs={filteredBlogs}
        similarBlogs={similarBlogs}
        adjacentBlogs={adjacentBlogs}
        sanitizedContent={sanitizedContent}
        tableOfContents={tableOfContents}
        slug={slug}
      />
    );
    
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
        <p className="text-gray-600 mb-6">The requested blog post could not be found.</p>
        <a 
          href="/blog" 
          className="bg-[#E12827] text-white px-6 py-3 rounded-md hover:bg-[#c82322] transition duration-200"
        >
          Back to Blog
        </a>
      </div>
    );
  }
}
