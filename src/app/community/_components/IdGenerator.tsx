"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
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

type Side = "front" | "back";
const sides: Side[] = ["front", "back"];

const ID_NUMBER = "#047-000";

// Current date as DD/MM/YY. Read on the client only (server snapshot is ""), so it never causes a hydration mismatch.
const today = () => new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "2-digit" });
const noopSubscribe = () => () => { };

export default function IdGenerator() {
    const [form, setForm] = useState({ alterEgo: "", wya: "", work: "", photo: "" });
    const dateIssued = useSyncExternalStore(noopSubscribe, today, () => "");
    const [side, setSide] = useState<Side>("front");

    // The front of the card mirrors the form live.
    const card: IdCardData = { ...form, idNumber: ID_NUMBER, dateIssued };

    const updateForm = (patch: Partial<typeof form>) => {
        setForm((f) => ({ ...f, ...patch }));
        setSide("front"); // show the face being edited
    };

    const readFile = (file?: File) => {
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = () => {
            updateForm({ photo: reader.result as string });
        };
        reader.readAsDataURL(file);
    };

    const ready = fields.every(({ key }) => form[key].trim());

    const generate = () => {
        setSide("front");
    };

    return (
        <section className="gap-15 relative mt-24 flex w-full flex-col items-center px-4 md:mt-[80px]">
            <div className="relative top-10 mb-20 flex flex-col items-center justify-center">
                <h2 className="text-center text-5xl tracking-[-0.05em] md:text-[60px]">REBELZ ID</h2>
                <p className="text-xl tracking-[-0.05em] text-[#AAAAAA]">ID GENERATOR</p>
            </div>

            {/* Laptop (lg+): inputs left, card + toggle right. Below lg the original stacked order is kept. */}
            <div className="flex w-full max-w-[1100px] flex-col gap-15 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                <div className="flex w-full flex-col items-center gap-15 lg:max-w-[562px] lg:flex-1">
                    <div className="flex w-full max-w-[562px] flex-col gap-[70px]">
                        {fields.map(({ key, label }) => (
                            <input
                                key={key}
                                type="text"
                                aria-label={label}
                                placeholder={label}
                                value={form[key]}
                                maxLength={maxLengths[key]}
                                onChange={(e) => updateForm({ [key]: e.target.value })}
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
                            <span role="status" className="flex flex-col items-center gap-3">
                                <Check aria-hidden className="size-8" strokeWidth={2.5} />
                                Image successfully uploaded
                            </span>
                        ) : (
                            <>
                                Drag your image here
                                <br />
                                or click to browse
                            </>
                        )}
                    </label>
                </div>

                <div className="flex w-full flex-col items-center gap-6 max-lg:order-first lg:w-[502px] lg:shrink-0">
                    <div role="group" aria-label="Card side" className="hidden gap-4 lg:flex">
                        {sides.map((s) => (
                            <button
                                key={s}
                                type="button"
                                aria-pressed={side === s}
                                onClick={() => setSide(s)}
                                className={`cursor-pointer rounded-[24px] border border-white px-6 py-1 text-xl uppercase tracking-[-0.05em] transition-opacity focus-visible:outline-2 focus-visible:outline-white ${side === s ? "bg-white text-black" : "bg-transparent opacity-70 hover:opacity-100"
                                    }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    <div className="flex w-full flex-col items-center gap-10 md:flex-row md:justify-center md:gap-4 lg:flex-col">
                        <figure className={`flex w-full max-w-[488px] flex-col items-center ${side === "front" ? "" : "lg:hidden"}`}>
                            <TiltCard className="w-full">
                                <IdCard data={card} />
                            </TiltCard>
                            <figcaption className="mt-4 text-xl tracking-[-0.05em] lg:hidden">FRONT</figcaption>
                        </figure>
                        <figure className={`flex w-full max-w-[502px] flex-col items-center ${side === "back" ? "" : "lg:hidden"}`}>
                            <TiltCard className="w-full">
                                <Image src={idBack} alt="Rebelz ID, back" className="h-auto w-full p-0 m-0" />
                            </TiltCard>
                            <figcaption className="mt-4 text-xl tracking-[-0.05em] lg:hidden">BACK</figcaption>
                        </figure>
                    </div>
                </div>
            </div>

            <p id="not-part-of-concern" className="max-w-[613px] px-2 text-center text-xs leading-[1.2] tracking-[-0.04em]">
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
