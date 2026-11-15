import type { StaticImageData } from "next/image";
import hero from "@/assets/images/experimental-college/article-hero.png";

/** Placeholder until there is live data: every article renders this content. */
export const article: { title: string; image: StaticImageData; paragraphs: string[] } = {
    title: "Before and After Void:\nA Real Life Story",
    image: hero,
    paragraphs: [
        "Void Dreams is a creative collective pushing the envelope of what it looks like to participate in a community of creatives. The Void team has built an intentional virtual space where African artists, musicians, and creatives of all disciplines come together to congregate, share ideas, and, most of all, collaborate. Retrospective collaboration and synchronized rebellion are at the core of Void’s ecosystem.",
        "We recognize that the “void” left by established systems and structures has made it difficult for Africa’s innovators and tastemakers to create significant, long-lasting impact. As we recognized the root of this problem, we’ve taken time to develop functional and comprehensive solutions. One of the clearest expressions of that work is Void Dreams’ Sound System — a way this community is challenging how we listen to music.",
        "Sound System is a listening experience built to highlight underground and emerging artists. It introduces audiences to music that is often overlooked and underrepresented. Playlists are developed collaboratively by enthusiastic music listeners, inviting us into the sounds that narrate their personal lives.",
        "We wanted to create a platform that supports artists outside mainstream systems and algorithms. Sound System is more than just a playlist; sounds tell stories, and stories highlight people, unique perspectives, and cultural movements. We encapsulate the pulse of the country sonically.",
    ],
};
