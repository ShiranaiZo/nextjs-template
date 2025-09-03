import { clsx, type ClassValue } from "clsx"
import { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { twMerge } from "tailwind-merge"
import { SeoType } from "./types";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function getEnv() {
    return process?.env;
}

export function getBaseApiUrl() {
    return (getEnv().NEXT_PUBLIC_API_PROTOCOL + '://' + getEnv().NEXT_PUBLIC_API_HOSTNAME || 'https://localhost:1337') + '/';
}

export function getApiUrl() {
    return getBaseApiUrl() + getEnv().NEXT_PUBLIC_API_PATH_API + '/';
}

export function getBaseAppUrl() {
    return getEnv().NEXT_PUBLIC_APP_PROTOCOL + '://' + getEnv().NEXT_PUBLIC_APP_HOSTNAME + '/';
}


export function getApiMedia(url: string | null) {
    if (url == null) return null;
    if (url.startsWith("data:")) return url;
    if (url.startsWith("http") || url.startsWith("//")) return url;
    
    return `${getBaseApiUrl()}${url}`;
}

export function filterBrand() {
    return {
        brand: {
            slug: {
                $eq: getEnv().NEXT_PUBLIC_API_BRAND_SLUG,
            },
        },
    }
}

export function parseViewportString(viewportStr: string): Partial<Viewport> {
    const viewport: Partial<Viewport> = {};
    
    const parts = viewportStr.split(',').map(part => part.trim());
    
    parts.forEach(part => {
        const [key, value] = part.split('=').map(item => item.trim());
        
        switch (key) {
            case 'width':
                viewport.width = value;
                break;
            case 'height':
                viewport.height = value;
                break;
            case 'initial-scale':
                viewport.initialScale = parseFloat(value);
                break;
            case 'minimum-scale':
                viewport.minimumScale = parseFloat(value);
                break;
            case 'maximum-scale':
                viewport.maximumScale = parseFloat(value);
                break;
            case 'user-scalable':
                viewport.userScalable = value === 'yes' || value === '1' || value === 'true';
                break;
            case 'viewport-fit':
                viewport.viewportFit = value as 'auto' | 'contain' | 'cover';
                break;
        }
    });
    
    return viewport;
}

export function getMetadata(seoData: SeoType, type: string = 'seo'): Metadata | Viewport {
    // type can be article, seo, or viewport
    const seo = seoData?.seo_settings;

    let result: Metadata | Viewport = {
        title: seo?.metaTitle || '',
        description: seo?.metaDescription || '',
        keywords: seo?.keywords || '',
        robots: seo?.metaRobots || '',
        authors: seo?.metaAuthors
            ? seo.metaAuthors
                .split(",")
                .map((name: string) => ({
                    name: name.trim()
                }))
            : [],
        alternates: {
            canonical: seo?.canonicalURL || '',
        },
        openGraph: {
            type: seo?.openGraph?.ogType == 'article' ? 'article' : 'website',
            title: seo?.openGraph?.ogTitle || '',
            description: seo?.openGraph?.ogDescription || '',
            images: getApiMedia(seo?.openGraph?.ogImage?.url) || '',
            url: seo?.openGraph?.ogUrl || ''
        }
    };

    // Soon
        // if (type == 'article') {
        //     result.openGraph = {
        //         ...result.openGraph,
        //         publishedTime: seoData.date || '';
        //         modifiedTime: seoData.updatedAt || '';
        //         authors: seoData.author || '';
        //         tags: seo?.keywords || '';
        //     }
        // }
    // ------
    

    if (type == 'viewport' && seo?.metaViewport) {
        result = parseViewportString(seo.metaViewport);
    }

    return result;
}
