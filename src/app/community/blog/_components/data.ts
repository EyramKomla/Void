import { posts } from "@/app/experimental-college/_components/data";

/** Row-major order of the 2-column grid in the design. */
const order = ["breakroom", "before-after", "vss-homage", "intro-vss", "hair-identity", "seek-asylum"];

/** Placeholder until there is live data: reuses the experimental college posts. */
export const blogPosts = order.flatMap((id) => posts.filter((p) => p.id === id));
