import "../assets/scss/globals.scss";
import { getBrandData, getSEOData } from "@/data/loaders";
import { Metadata, Viewport } from "next";
import { getApiMedia, getBaseAppUrl, parseViewportString } from "@/lib/utils";
import { BrandType, SeoType } from "@/lib/types";
import { headers } from "next/headers";
import { dummyHeaders } from "@/lib/dummy/headers";
import { Footer } from "@/components/layouts/Footer";
import { Header } from "@/components/layouts/Header";

export async function generateMetadata(): Promise<Metadata> {
    const brandData = await getBrandData();

    return {
        applicationName: brandData?.name ?? '',
        icons: {
            icon: getApiMedia(brandData?.contact_info?.favicon?.url) ?? '',
        },
    }
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const brandData = await getBrandData();

    return (
        <html lang="en">
            <body className=''>
                <Header brandData={brandData} />
                {children}
                <Footer brandData={brandData} />
            </body>
        </html>
    );
}
