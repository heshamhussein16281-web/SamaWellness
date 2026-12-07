import { BlogPost } from "./blog-data";

const EXCLUDED_SLUG = "addiction-treatment-egypt";

function extractLinkedSlugs(content: string, hrefPrefix: string): string[] {
  const regex = new RegExp(`href="${hrefPrefix}/([a-zA-Z0-9-]+)"`, "g");
  const slugs: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    if (!slugs.includes(match[1])) slugs.push(match[1]);
  }
  return slugs;
}

/**
 * Picks 3 posts related to `post`: first posts it links to in its own
 * content (in order of appearance), then same-category posts, then the
 * newest remaining posts. Always excludes the current post and the
 * addiction-treatment article.
 */
export function getRelatedPosts(
  post: BlogPost,
  allPosts: BlogPost[],
  hrefPrefix: "/blog" | "/ar/blog"
): BlogPost[] {
  const related: BlogPost[] = [];
  const seen = new Set<string>([post.slug, EXCLUDED_SLUG]);

  const addPost = (p: BlogPost | undefined) => {
    if (p && !seen.has(p.slug)) {
      related.push(p);
      seen.add(p.slug);
    }
  };

  for (const slug of extractLinkedSlugs(post.content, hrefPrefix)) {
    if (related.length >= 3) break;
    addPost(allPosts.find((p) => p.slug === slug));
  }

  if (related.length < 3) {
    for (const p of allPosts) {
      if (related.length >= 3) break;
      if (p.category === post.category) addPost(p);
    }
  }

  if (related.length < 3) {
    const remaining = allPosts
      .filter((p) => !seen.has(p.slug))
      .sort(
        (a, b) =>
          new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
      );
    for (const p of remaining) {
      if (related.length >= 3) break;
      addPost(p);
    }
  }

  return related.slice(0, 3);
}
