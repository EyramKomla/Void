import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import heroBg from "@/assets/images/community/comm-hero-bg-7ff329.png";
import texture from "@/assets/images/community/comm-texture.png";
import emblem from "@/assets/images/community/comm-emblem.png";
import discord from "@/assets/images/community/discord.svg";
import vector from "@/assets/images/community/comm-vector.svg";
import Footer from "@/components/Footer";
import CommunityHeader from "./_components/CommunityHeader";
import IdGenerator from "./_components/IdGenerator";


export const metadata: Metadata = {
    title: "Community | Void Dreams",
    description: "Seek asylum. Join the Void Dreams community.",
};

export default function CommunityPage() {

    return (
        <main className="font-syne-mono relative flex min-h-dvh w-full text-[20px] flex-1 flex-col items-center overflow-hidden bg-[#060000] text-white">
            <div className="absolute inset-x-0 top-0 h-162.5">
                <Image src={heroBg} alt="seek asylum" fill preload sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-black/40" />
            </div>



            <Image
                src={texture}
                alt=""
                aria-hidden
                className="pointer-events-none absolute top-[723px] left-1/2 h-[2500px] w-[2500px] max-w-none -translate-x-1/2 opacity-[0.21]"
            />

            <CommunityHeader />

            <Link href="/home">
                <Image src={vector} alt="" aria-hidden className="max-md:w-20 fixed bottom-8 right-2 max-md:top-8 z-1000" />
            </Link>



            <section className="relative top-20 mt-16 flex w-full flex-col gap-y-16 items-center px-4 md:mt-[100px]">
                <h1 className="font-spray-letters text-center text-[4rem] leading-none tracking-[-0.05em] sm:text-[6rem] md:text-[8rem]">
                    SEEK ASYLUM
                </h1>
                <a href="https://discord.gg/2qDaP66btQ" target="_blank" rel="noopener noreferrer" aria-label="Join our Discord" className="block focus-visible:outline-2 focus-visible:outline-white md:mt-16">
                    <Image src={discord} alt="" width={96} height={94} />
                </a>
                <Image src={emblem} alt="" aria-hidden width={674} height={674} className="mt-4 h-auto w-full max-w-[674px]" />
            </section>

            <p className="relative mt-16 max-w-[850px] px-6 text-center leading-[1.3] whitespace-pre-line md:mt-[100px] md:text-[20px]">
                {`Void Dreams is the future of African popular culture—a forward movement forged in art, fashion, creativity, and innovation.
We are here to connect, inspire, and empower. To build a living, breathing community that thrives on individuality, collaboration, and cultural evolution.
At our core is a growing community of creatives: thinkers, makers, rebels, and visionaries. Through our Discord hub, we offer a space to share resources, spark dialogue, and cultivate groundbreaking ideas. We listen, we learn, we collaborate. Together, we solve the challenges that hold back our creative ecosystem.
Void Dreams is a launchpad for untapped talent. We shine a light on the overlooked. We amplify unheard voices. When we create, we create together—and we put our people on.
This is not just culture. This is counterculture. A quiet rebellion, driven by the youth, rising to reclaim the narrative and reshape the future on our own terms.
We are here to ignite a creative revolution. To empower, uplift, and inspire a generation that refuses to wait its turn. We are building an ecosystem where young African visionaries don’t just survive—they thrive.
Void Dreams exists to uplift, to challenge, and to create space for people to dream freely and build boldly.`}
            </p>

            <IdGenerator />

            <Footer />
        </main>
    );
}
