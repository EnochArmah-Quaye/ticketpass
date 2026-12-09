const apiUrl = process.env.NEXT_PUBLIC_API_URL; 
if (!apiUrl) { 
    throw new Error("NEXT_PUBLIC_API_URL is missing. Add it to .env.local and restart `npm run dev`."); 
} 
export const env = { 
    apiUrl: apiUrl.replace(/\/+$/, ""), // no trailing slash 
} as const;