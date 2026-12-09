/* <input type="datetime-local"> value ("2026-12-20T18:00", no zone) -> 
              ISO instant ("2026-12-20T18:00:00.000Z"). */
export function localInputToInstant(value: string): string {
    return new Date(value).toISOString();
}

/* ISO instant from the API -> 
    value for <input type="datetime-local"> in the browser's time zone. */
export function instantToLocalInput(iso: string): string {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatInstant(iso: string): string {
    return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" })
    .format(new Date(iso));
}

export function isValidLocalInput(value: string): boolean {
    return value !== "" && !Number.isNaN(new Date(value).getTime());
}