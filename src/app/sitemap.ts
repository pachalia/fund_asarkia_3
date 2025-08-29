import { MetadataRoute } from "next";

const sitemap = ():MetadataRoute.Sitemap => {
    return [
        {
            url: 'https://andreypachalia.ru',
            lastModified: new Date(),
            changeFrequency:"weekly",
            priority: 1
        },
        {
            url: 'https://andreypachalia.ru/blog/',
            lastModified: new Date(),
            changeFrequency:"weekly",
            priority: 1
        },
        {
            url: 'https://andreypachalia.ru/civil/',
            lastModified: new Date(),
            changeFrequency:"weekly",
            priority: 1
        },
        {
            url: 'https://andreypachalia.ru/culture/',
            lastModified: new Date(),
            changeFrequency:"weekly",
            priority: 1
        },
        {
            url: 'https://andreypachalia.ru/video/',
            lastModified: new Date(),
            changeFrequency:"monthly",
            priority: 1
        },
        {
            url: 'https://andreypachalia.ru/post/',
            lastModified: new Date(),
            changeFrequency:"weekly",
            priority: 1
        },
    ]
}
export default sitemap