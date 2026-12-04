import Link from "next/link";

const navLinks = [
    { label: "Gallery", href: "/community/gallery" },
    { label: "Blog", href: "/community/blog" },
    { label: "Opportunities", href: "#" },
] as const;

type NavLabel = (typeof navLinks)[number]["label"];

export default function CommunityHeader({ active }: { active?: NavLabel }) {
    return (
        <nav className="relative flex w-full flex-wrap gap-3 px-6 pt-[53px] text-xl tracking-[-0.05em] md:gap-[28px] md:px-[52px]">
            {navLinks.map(({ label, href }) => (
                <Link
                    key={label}
                    href={href}
                    className={`hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white max-md:text-sm ${active === label ? "border-b border-white" : ""
                        }`}
                >
                    {label}
                </Link>
            ))}

            <a
                href="https://discord.gg/2qDaP66btQ"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto transition-colors hover:text-[#5865F2] focus-visible:outline-2 focus-visible:outline-white max-md:text-sm"
            >
                Join us on Discord
            </a>
        </nav>
    );
}
