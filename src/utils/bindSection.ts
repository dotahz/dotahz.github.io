import type { AstroComponentFactory } from "astro/runtime/server/index.js";
export interface SectionRef {
    readonly title: string;
    readonly sectionId: string;
}
export interface BoundSection {
    readonly ref: SectionRef;
    readonly component: AstroComponentFactory;
}
export function normalizeId(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/['’]/g, '')           // remove apostrophes
        .replace(/[^a-z0-9]+/g, '-')    // replace non-alphanumeric groups
        .replace(/^-+|-+$/g, '');       // trim leading trailing hyphens
}
export function bindSection(
    title: string,
    component: AstroComponentFactory
): BoundSection {
    const ref: SectionRef = {
        title,
        sectionId: normalizeId(title)
    };
    return { ref, component };
}