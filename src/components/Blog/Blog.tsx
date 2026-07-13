import { useRef } from "react";
import { motion } from "framer-motion";
import { FaRegClock, FaArrowRight, FaRss } from "react-icons/fa";
import { blog } from "../../data/portfolio";
import { staggerContainer, staggerItem } from "../../animations/variants";
import SectionHeading from "../shared/SectionHeading";

function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function BlogCard({
    post,
    featured,
}: {
    post: (typeof blog)[number];
    featured?: boolean;
}) {
    const ref = useRef<HTMLElement>(null);

    return (
        <motion.article
            ref={ref}
            variants={staggerItem}
            className={`blog-card${featured ? " blog-card--featured" : ""}`}
            style={{ "--blog-color": post.color } as React.CSSProperties}
        >
            <div className="blog-card-glow" />
            <div className="blog-card-inner">
                <div className="blog-card-top">
                    <span className="blog-topic">{post.topic}</span>
                    <span className="blog-read-time">
                        <FaRegClock />
                        {post.readTime}
                    </span>
                </div>
                <div className="blog-visual">
                    <div className="blog-visual-grid" />
                    <div className="blog-visual-line" style={{ background: post.color }} />
                    <FaRss className="blog-visual-icon" style={{ color: post.color }} />
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <div className="blog-card-bottom">
                    <span className="blog-date">{formatDate(post.date)}</span>
                    <motion.span
                        className="blog-read-link"
                        whileHover={{ x: 4 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                        Read <FaArrowRight />
                    </motion.span>
                </div>
            </div>
        </motion.article>
    );
}

export default function Blog() {
    const [featured, ...rest] = blog;

    return (
        <section className="blog" id="blog">
            <div className="container">
                <SectionHeading
                    eyebrow="Insights & Writing"
                    title="The Analytics Journal"
                    subtitle="Field notes on SQL, Python, Power BI, and the craft of turning data into decisions."
                />
                <motion.div
                    className="blog-layout"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    <BlogCard post={featured} featured />
                    <div className="blog-list">
                        {rest.map((post) => (
                            <BlogCard key={post.title} post={post} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
