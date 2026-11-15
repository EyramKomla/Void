import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import vector from "@/assets/images/community/comm-vector.svg";
import Footer from "@/components/Footer";
import ArticleNav from "../../_components/ArticleNav";
import { article } from "../../_components/article-content";
import { categories } from "../../_components/data";

export const metadata: Metadata = {
    title: `${article.title.replace("\n", " ")} | Void Dreams`,
    description: "Read the latest from the Void Dreams Experimental College.",
};

export default async function ArticlePage({ params }: PageProps<"/experimental-college/[category]/[article]">) {
    const { category } = await params;
    if (!categories.some((c) => c.id === category)) notFound();

    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <ArticleNav activeCategory={category} />

            <article className="relative flex w-full flex-col items-center px-6 pt-16 md:pt-[90px]">
                <h1 className="text-center text-3xl leading-[1.2] tracking-[-0.05em] whitespace-pre-line md:text-[40px]">
                    {article.title}
                </h1>

                <div className="relative mt-10 aspect-[791/570] w-full max-w-[791px] overflow-hidden">
                    <Image src={article.image} alt="" fill priority sizes="791px" className="object-cover" />
                </div>

                <div className="mt-[60px] flex w-full max-w-[602px] flex-col gap-4 pb-24 text-justify text-base tracking-[-0.05em]">
                    {article.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>

                <Image
                    src={vector}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute top-[350px] right-[40px] hidden w-[86px] md:block"
                />
            </article>

            <Footer />
        </main>
    );
}
