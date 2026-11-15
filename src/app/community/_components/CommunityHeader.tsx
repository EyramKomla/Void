import Link from "next/link";

const navLinks = [
    { label: "Gallery", href: "/community/gallery" },
    { label: "Blog", href: "/community/blog" },
    { label: "Opportunities", href: "#" },
] as const;

type NavLabel = (typeof navLinks)[number]["label"];

export default function CommunityHeader({ active }: { active?: NavLabel }) {
    return (
        <nav className="relative flex w-full flex-wrap gap-6 px-6 pt-[53px] text-xl tracking-[-0.05em] md:gap-[28px] md:px-[52px]">
            {navLinks.map(({ label, href }) => (
                <Link
                    key={label}
                    href={href}
                    className={`hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white ${
                        active === label ? "border-b border-white" : ""
                    }`}
                >
                    {label}
                </Link>
            ))}
        </nav>
    );
}
