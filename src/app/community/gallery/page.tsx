import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import folder from "@/assets/images/community/gallery/folder.svg";
import vector from "@/assets/images/community/comm-vector.svg";
import Footer from "@/components/Footer";
import CommunityHeader from "../_components/CommunityHeader";
import { folders } from "./_components/data";

export const metadata: Metadata = {
    title: "Gallery | Void Dreams",
    description: "Browse the Void Dreams community gallery.",
};

export default function GalleryPage() {
    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <CommunityHeader active="Gallery" />

            <Link href="/home">
                <Image src={vector} alt="" aria-hidden className="max-md:w-20 fixed bottom-8 right-2 max-md:top-8 z-1000" />
            </Link>

            <section className="relative mt-[120px] mb-[200px] flex w-full flex-wrap justify-center gap-x-[110px] gap-y-12 px-6 md:justify-start md:px-[158px]">
                {folders.map(({ slug, label }) => (
                    <Link
                        key={slug}
                        href={`/community/gallery/${slug}`}
                        className="flex flex-col items-start gap-5 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white"
                    >
                        <Image src={folder} alt="" aria-hidden width={114} height={95} />
                        <span className="text-base tracking-[-0.05em]">{label}</span>
                    </Link>
                ))}
            </section>

            <Footer />
        </main>
    );
}
