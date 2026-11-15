import Image from "next/image";
import template from "@/assets/images/community/void-membership-front.png";

export type IdCardData = {
    photo: string; // may be empty
    alterEgo: string;
    wya: string;
    work: string;
    idNumber: string;
    dateIssued: string;
};

const textBase = "absolute font-syne-mono uppercase text-[#1a1a1a] truncate whitespace-nowrap";
const value = `${textBase} text-[3.2cqw] leading-none`;

export default function IdCard({ data }: { data: IdCardData | null }) {
    return (
        <div className="relative w-full aspect-[913/560] select-none" style={{ containerType: "inline-size" }}>
            <Image src={template} alt="Rebelz ID, front" fill sizes="(min-width: 768px) 488px, 100vw" className="object-cover" />

            {data && (
                <>
                    {data.photo && (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={data.photo}
                                alt=""
                                className="absolute left-[9.4%] top-[26.1%] h-[46%] w-[23.8%] rounded-[0.5cqw] object-cover"
                            />
                        </>
                    )}

                    <span className={`${value} max-w-[30%] font-bold`} style={{ left: "41.3%", top: "37.3%" }}>{data.alterEgo}</span>

                    <span className={`${value} max-w-[20%] font-bold`} style={{ left: "74.8%", top: "37.3%" }}>{data.wya}</span>

                    <span className={`${value} max-w-[30%] font-bold`} style={{ left: "41.3%", top: "50.1%" }}>{data.work}</span>

                    <span className={`${value} max-w-[30%] font-bold`} style={{ left: "41.3%", top: "63.2%" }}>{data.idNumber}</span>

                    <span className={`${value} max-w-[20%] font-bold`} style={{ left: "74.8%", top: "63.2%" }}>{data.dateIssued}</span>
                </>
            )}
        </div>
    );
}
