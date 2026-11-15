import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import vector from "@/assets/images/community/comm-vector.svg";
import { article } from "@/app/experimental-college/_components/article-content";
import Footer from "@/components/Footer";
import CommunityHeader from "../../_components/CommunityHeader";
import { blogPosts } from "../_components/data";

export const metadata: Metadata = {
    title: `${article.title.replace("\n", " ")} | Void Dreams`,
    description: "Read the latest from the Void Dreams community.",
};

export function generateStaticParams() {
    return blogPosts.map(({ id }) => ({ article: id }));
}

export default async function BlogArticlePage({ params }: PageProps<"/community/blog/[article]">) {
    const { article: slug } = await params;
    if (!blogPosts.some((p) => p.id === slug)) notFound();

    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <CommunityHeader active="Blog" />

            <Link href="/home">
                <Image src={vector} alt="" aria-hidden className="max-md:w-20 fixed bottom-8 right-2 max-md:top-8 z-1000" />
            </Link>

            <article className="relative flex w-full flex-col items-center px-6 pt-12 md:pt-[50px]">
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
            </article>

            <Footer />
        </main>
    );
}
