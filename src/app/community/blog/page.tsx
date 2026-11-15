import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import vector from "@/assets/images/community/comm-vector.svg";
import hero from "@/assets/images/community/blog/blog-hero.png";
import Footer from "@/components/Footer";
import CommunityHeader from "../_components/CommunityHeader";
import { blogPosts } from "./_components/data";

export const metadata: Metadata = {
    title: "Blog | Void Dreams",
    description: "Stories and updates from the Void Dreams community.",
};

export default function BlogPage() {
    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <CommunityHeader active="Blog" />

            <Link href="/home">
                <Image src={vector} alt="" aria-hidden className="max-md:w-20 fixed bottom-8 right-2 max-md:top-8 z-1000" />
            </Link>

            <section className="relative mt-6 flex aspect-[964/560] w-full max-w-[964px] items-end overflow-hidden px-6 md:mt-0">
                <Image src={hero} alt="" fill preload sizes="964px" className="object-cover" />
                <h1 className="relative pb-6 text-2xl leading-[1.2] tracking-[-0.05em] whitespace-pre-line md:text-[40px]">
                    {"Void is a Coup: Enter The\nVoid Dreams Community"}
                </h1>
            </section>

            <ul className="relative mt-[50px] mb-[200px] grid w-full max-w-[1080px] grid-cols-1 gap-x-[134px] gap-y-[60px] px-6 md:grid-cols-2 md:px-0">
                {blogPosts.map((post) => (
                    <li key={post.id}>
                        <Link
                            href={`/community/blog/${post.id}`}
                            className="flex gap-[25px] hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white"
                        >
                            <div className="relative size-[102px] shrink-0 overflow-hidden">
                                <Image src={post.image} alt="" fill sizes="102px" className="object-cover" />
                            </div>
                            <div className="flex min-h-[109px] flex-col">
                                <h2 className="text-2xl leading-[1.2] tracking-[-0.05em] whitespace-pre-line">{post.title}</h2>
                                <ul className="mt-2 flex gap-1">
                                    {post.tags.map((tag) => (
                                        <li
                                            key={tag}
                                            className="rounded-[8px] border border-white px-1 text-[8px] leading-3 tracking-[-0.05em] opacity-70"
                                        >
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-auto pt-3 text-[8px] tracking-[-0.05em]">{post.date}</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>

            <Footer />
        </main>
    );
}
