import { MetadataRoute } from "next";

const robots = ():MetadataRoute.Robots => {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow:['/admin', '/mobile']
        },
        sitemap: "https://andreypachalia.ru/sitemap.xml"
    }
}
export default robots