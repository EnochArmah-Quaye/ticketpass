const ghs = new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS" });

/** 2550 -> "GH₵25.50". The API sends whole pesewas; only the screen shows cedis. */
export function formatPesewas(pesewas: number): string {
    return ghs.format(pesewas / 100);
}

/** "25.50" -> 2550. Returns null if the text is not a valid amount with at most 2 decimals. */
export function cedisToPesewas(input: string): number | null {
    const text = input.trim();
    if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
    const [whole, frac = ""] = text.split(".");
    return Number(whole) * 100 + Number(frac.padEnd(2, "0"));
}