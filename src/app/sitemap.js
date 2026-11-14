export default function sitemap() {
    const baseURL = process.env.NEXT_PUBLIC_APP_URL;
    return [
        {
            url: baseURL,
            lastModified: new Date(),
        },
    ]
}