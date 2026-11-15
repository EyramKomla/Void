import Link from "next/link";
import { categories } from "./data";
import { pillBase, pillState } from "./pill";

export default function ArticleNav({ activeCategory }: { activeCategory: string }) {
    return (
        <nav aria-label="Categories" className="relative w-full">
            <div className="scrollbar-none [&::-webkit-scrollbar]:hidden flex gap-6.5 overflow-x-auto px-4 py-6">
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={`/experimental-college?category=${category.id}`}
                        aria-current={activeCategory === category.id ? "page" : undefined}
                        className={`${pillBase} ${pillState(category, activeCategory)} py-5 shrink-0 px-23 text-xl whitespace-nowrap tracking-[-0.05em]`}
                    >
                        {category.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
