/** @type {import('next').NextConfig} */
import pkg from '@next/env'

const { loadEnvConfig } = pkg

const projectDir = process.cwd()
loadEnvConfig(projectDir)

const env = process?.env

const nextConfig = {
    allowedDevOrigins: [env.NEXT_PUBLIC_APP_HOSTNAME || 'localhost'],
    images: {
        remotePatterns: [
            // Main
            {
                protocol: env.NEXT_PUBLIC_API_PROTOCOL || "https",
                hostname: env.NEXT_PUBLIC_API_HOSTNAME || "localhost",
                pathname: '/**',
            },

            // Default Placeholder 
            {
                protocol: "https",
                hostname: "placehold.co",
            },
            
            // Tiktok
            {
                protocol: 'https',
                hostname: 'p16-sign-va.tiktokcdn.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'p16-va.tiktokcdn.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'p16-sign-sg.tiktokcdn.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'p16-sg.tiktokcdn.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'p16-sign-muse.tiktokcdn.com',
                pathname: '/**',
            },

            // Instagram
            {
                protocol: 'https',
                hostname: 'scontent.cdninstagram.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'scontent.xx.fbcdn.net',
                pathname: '/**'
            },
            {
                protocol: 'https',
                hostname: 'scontent-sin*-*.cdninstagram.com',
                pathname: '/**'
            },
        ],
    },
};

export default nextConfig;