/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns:[{protocol:"https", hostname: 'andreypachalia.ru'}],
        unoptimized: true
    },
    cacheMaxMemorySize: 0

}

module.exports = nextConfig
