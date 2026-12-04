import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogs, getBlogBySlug } from "@/data/blogs";
import { Navigation } from "@/components/Interactions";
import { Footer } from "@/components/Sections";
import { BlogDetailClient } from "@/components/BlogDetailClient";

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Allen Wellness Care" };
  }
  return pageMetadata(`${post.title} | Allen Wellness Care`, post.excerpt, `/blogs/${slug}`, post.image);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = blogs.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const post = blogs[currentIndex];
  const prevPost = blogs[(currentIndex - 1 + blogs.length) % blogs.length];
  const nextPost = blogs[(currentIndex + 1) % blogs.length];

  return (
    <>
      <Navigation forceSolid />
      <BlogDetailClient post={post} prevPost={prevPost} nextPost={nextPost} />
      <Footer />
    </>
  );
}
