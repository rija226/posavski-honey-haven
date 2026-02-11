import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { blogPosts } from "./Blog";
import { Button } from "@/components/ui/button";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-heading text-3xl font-bold mb-4">Članak nije pronađen</h1>
        <Button asChild variant="outline">
          <Link to="/blog">← Nazad na blog</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <section className="relative h-[45vh] min-h-[350px] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-charcoal/30" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} /> Nazad na blog
          </Link>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl">{post.title}</h1>
          <div className="flex items-center gap-2 text-white/60 text-sm mt-4">
            <CalendarDays size={14} />
            {post.date}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <article className="max-w-3xl mx-auto prose-sm md:prose">
            {post.content.split("\n\n").map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed mb-5">{para}</p>
            ))}
          </article>
        </div>
      </section>
    </>
  );
};

export default BlogPost;
