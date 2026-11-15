import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import vector from "@/assets/images/community/comm-vector.svg";
import Footer from "@/components/Footer";
import CommunityHeader from "../../_components/CommunityHeader";
import { folders } from "../_components/data";

export const metadata: Metadata = {
    title: "Gallery | Void Dreams",
    description: "Browse the Void Dreams community gallery.",
};

export function generateStaticParams() {
    return folders.map(({ slug }) => ({ "folder-name": slug }));
}

export default async function GalleryFolderPage({ params }: PageProps<"/community/gallery/[folder-name]">) {
    const { "folder-name": folderName } = await params;
    if (!folders.some((f) => f.slug === folderName)) notFound();

    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <CommunityHeader active="Gallery" />

            <Link href="/home">
                <Image src={vector} alt="" aria-hidden className="max-md:w-20 fixed bottom-8 right-2 max-md:top-8 z-1000" />
            </Link>

            <div className="relative mt-[80px] mb-[200px] flex w-full max-w-[1171px] flex-col gap-10 px-6 md:px-0">
                <div className="w-fit border border-white px-3.5 py-1 text-base tracking-[-0.05em] opacity-50">
                    {`gallery/${folderName.replaceAll("-", "_")}`}
                </div>

                <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                    {Array.from({ length: 12 }, (_, i) => (
                        <div key={i} className="aspect-[192/262] w-full border border-white" />
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
