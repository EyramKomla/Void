import type { Category } from "./data";

/**
 * Pill styling. `selected === null` is the home (cloud) state, where featured
 * categories read as selected.
 */
export function pillState(category: Category, selected: string | null) {
    const isSelected = selected === category.id || (selected === null && !!category.featured);
    if (category.featured) {
        return isSelected ? "border-[#FF0000] bg-[#FF0000]" : "border-[#FF0000] bg-transparent";
    }
    return isSelected ? "border-white bg-[#575757]" : "border-white bg-transparent";
}

export const pillBase =
    "rounded-[24px] border opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white";
