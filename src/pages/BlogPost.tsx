import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "./Blog";
import { Button } from "@/components/ui/button";
import Baner from "@/components/kosnica/Baner";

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
      <Baner
        vrsta="clanak"
        motiv="sace"
        naslov={post.title}
        tekst={post.date}
        iznad={<Link to="/blog" className="pm-nazad"><ArrowLeft size={18} /> Nazad na blog</Link>}
      />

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
