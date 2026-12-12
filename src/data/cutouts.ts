/* Transparent product cutouts (backgrounds removed) — the floating-product look */
const FILES = import.meta.glob("../assets/cutouts/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export const CUTOUTS: Record<string, string> = {};
for (const [key, value] of Object.entries(FILES)) {
  CUTOUTS[key.split("/").pop()!.replace(/\.webp$/, "")] = value;
}

/** Prefer the transparent cutout; fall back to the inlined photo. */
export function productVisual(id: string, fallback?: string): string | undefined {
  return CUTOUTS[id] ?? fallback;
}
