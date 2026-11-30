import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "5 Benefits of Regular Spa Treatment for Your Health",
    image: "/retreat/massage.webp",
    alt: "Guest receiving a soothing therapeutic spa massage session",
    href: "#booking",
  },
  {
    id: 2,
    title: "How Aromatherapy Helps Reduce Stress and Anxiety",
    image: "/retreat/aroma.webp",
    alt: "Relaxation with pure botanical essential oils and gentle touch",
    href: "#booking",
  },
  {
    id: 3,
    title: "Top Skincare Treatments for Healthy and Glowing Skin",
    image: "/retreat/facial.webp",
    alt: "Illuminating facial treatment and skin rejuvenation ritual",
    href: "#booking",
  },
];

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
              <div className="blog-photo-wrap">
                <Image
                  src={blog.image}
                  alt={blog.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover"
                />
              </div>

              <h3 className="blog-title">{blog.title}</h3>

              <div className="blog-divider" />

              <a href={blog.href} className="blog-read-more" aria-label={`Read more: ${blog.title}`}>
                <span>Read More</span>
                <span className="blog-read-circle">
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
