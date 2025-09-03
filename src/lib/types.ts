export interface DefaultType{
    id: number;
    documentId: number;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface ImageType {
    id: number;
    url: string;
    width: number;
    height: number;
    caption: string;
    alternativeText: string;
}

export interface BrandType extends DefaultType{
    name: string;
    slug: string;
    url: string;
    description: string;
    contact_info: {
        email: string;
        phone: string;
        logo: ImageType;
        white_logo: ImageType;
        favicon: ImageType;
        address: string;
    },
    social_links: Array<{
        id: number;
        social_platform: string;
        url: string;
    }>
}

export interface SeoType extends DefaultType{
    name: string;
    slug: string;
    brand: BrandType;
    seo_settings: {
        metaTitle: string;
        metaDescription: string;
        keywords: string;
        metaRobots: string;
        metaViewport: string;
        metaAuthors: string;
        canonicalURL: string;
        openGraph: {
            ogTitle: string;
            ogType: string;
            ogDescription: string;
            ogUrl: string;
            ogImage: ImageType;
        }
    }
}