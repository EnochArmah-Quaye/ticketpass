/** Only allow redirects to paths inside this
  site ("/events"), never "//evil.com" or "https://evil.com". */

  export function safeNext(value: string | null | undefined, fallback = "/"): string {
    if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
    return value;
  }