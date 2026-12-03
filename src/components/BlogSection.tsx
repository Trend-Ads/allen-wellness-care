import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";

export function BlogSection() {
  return (
    <section id="blogs" className="blogs-section section" aria-labelledby="blogs-heading">
      <div className="blogs-container">
        {/* Header */}
        <div className="blogs-header reveal">
          <div className="blogs-header-left">
            <div className="blogs-chip">
              <span className="blogs-chip-dot" />
              Latest Blogs
            </div>
            <h2 id="blogs-heading" className="blogs-heading">
              Experience premium care &amp; deep relaxation
            </h2>
          </div>

          <div className="blogs-header-right">
            <p className="blogs-lead">
              Enjoy a luxurious spa environment where comfort, relaxation, &amp; care come together. Our personalized treatments help reduce stress, improve circulation.
            </p>
            <a href="#booking" className="blogs-cta-btn">
              <span className="blogs-cta-arrow">
                <ArrowUpRight size={17} strokeWidth={2.4} />
              </span>
              <span>View All Blogs</span>
            </a>
          </div>
        </div>

        {/* 3 Blog Cards */}
        <div className="blogs-grid">
          {blogs.map(blog => (
            <article key={blog.id} className="blog-card reveal">
              <Link href={`/blogs/${blog.slug}`} className="blog-photo-wrap" aria-label={blog.title}>
                <Image
                  src={blog.image}
                  alt={blog.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover"
                />
              </Link>

              <Link href={`/blogs/${blog.slug}`}>
                <h3 className="blog-title">{blog.title}</h3>
              </Link>

              <div className="blog-divider" />

              <Link
                href={`/blogs/${blog.slug}`}
                className="blog-read-more"
                aria-label={`Read more: ${blog.title}`}
              >
                <span>Read More</span>
                <span className="blog-read-circle">
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
