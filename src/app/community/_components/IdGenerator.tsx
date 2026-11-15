"use client";

import { useState } from "react";
import Image from "next/image";
import idBack from "@/assets/images/community/id-back.png";
import TiltCard from "@/components/TiltCard";
import IdCard, { type IdCardData } from "@/components/IdCard";

type FormKey = "alterEgo" | "wya" | "work";

const fields: { key: FormKey; label: string }[] = [
    { key: "alterEgo", label: "ALTER EGO" },
    { key: "wya", label: "WYA" },
    { key: "work", label: "WORK" },
];

const maxLengths: Record<FormKey, number> = { alterEgo: 20, wya: 12, work: 20 };

export default function IdGenerator() {
    const [form, setForm] = useState({ alterEgo: "", wya: "", work: "", photo: "" });
    const [fileName, setFileName] = useState("");
    const [card, setCard] = useState<IdCardData | null>(null);

    const readFile = (file?: File) => {
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = () => {
            setForm((f) => ({ ...f, photo: reader.result as string }));
            setFileName(file.name);
        };
        reader.readAsDataURL(file);
    };

    const ready = fields.every(({ key }) => form[key].trim());

    const generate = () => {
        setCard({
            ...form,
            idNumber: "#047-000",
            dateIssued: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "2-digit" }),
        });
    };

    return (
        <section className="gap-15 relative mt-24 flex w-full flex-col items-center px-4 md:mt-[80px]">
            <div className="relative top-10 flex flex-col items-center justify-center">
                <h2 className="text-center text-5xl tracking-[-0.05em] md:text-[60px]">REBELZ ID</h2>
                <p className="text-xl tracking-[-0.05em] text-[#AAAAAA]">ID GENERATOR</p>
            </div>

            <div className="flex w-full max-w-[1100px] flex-col items-center gap-10 md:flex-row md:justify-center md:gap-4">
                <figure className="flex w-full max-w-[488px] flex-col items-center">
                    <TiltCard className="w-full">
                        <IdCard data={card} />
                    </TiltCard>
                    <figcaption className="mt-4 text-xl tracking-[-0.05em]">FRONT</figcaption>
                </figure>
                <figure className="flex w-full max-w-[502px] flex-col items-center">
                    <TiltCard className="w-full">
                        <Image src={idBack} alt="Rebelz ID, back" className="h-auto w-full p-0 m-0" />
                    </TiltCard>
                    <figcaption className="mt-4 text-xl tracking-[-0.05em]">BACK</figcaption>
                </figure>
            </div>

            <div className="flex w-full max-w-[562px] flex-col gap-[70px]">
                {fields.map(({ key, label }) => (
                    <input
                        key={key}
                        type="text"
                        aria-label={label}
                        placeholder={label}
                        value={form[key]}
                        maxLength={maxLengths[key]}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="w-full border-0 border-b border-white bg-transparent pb-1 text-xl tracking-[-0.05em] text-white outline-none placeholder:text-white focus-visible:border-b-2"
                    />
                ))}
            </div>

            <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    e.preventDefault();
                    readFile(e.dataTransfer.files[0]);
                }}
                className="flex h-[241px] w-[263px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[5px] bg-[#D9D9D9] px-14 text-center text-[15px] leading-[1.2] tracking-[-0.04em] text-[#160000] shadow-[inset_-5px_3px_2px_rgba(0,0,0,0.3)]"
            >
                <input type="file" accept="image/*" className="hidden" onChange={(e) => readFile(e.target.files?.[0])} />
                {form.photo ? (
                    <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={form.photo} alt="Selected" className="mb-2 h-[140px] w-[140px] rounded-[3px] object-cover" />
                        <span className="max-w-full truncate">{fileName}</span>
                    </>
                ) : (
                    <>
                        Drag your image here
                        <br />
                        or click to browse
                    </>
                )}
            </label>

            <p className="max-w-[613px] px-2 text-center text-xl leading-[1.2] tracking-[-0.04em]">
                This ID is not a marketing campaign aimed at getting random people into our community. This ID is an important part of the Void Dreams world reserved for people who resonate with our mission and those who want to participate in the growth of the community long term.
            </p>

            <button
                type="button"
                disabled={!ready}
                onClick={generate}
                className="button3d h-10 w-[176px] md:relative md:bottom-5 disabled:cursor-not-allowed disabled:opacity-50"
            >
                GENERATE
            </button>
        </section>
    );
}
