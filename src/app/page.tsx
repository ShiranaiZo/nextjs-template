import qs from "qs";
import { getMetadata} from "@/lib/utils";
import { Metadata, Viewport } from "next";
import { getSEOData } from "@/data/loaders";

// Don't remove
    export async function generateMetadata(): Promise<Metadata> {
        const seoData = await getSEOData('home');

        return getMetadata(seoData, 'seo');
    }

    export async function generateViewport(): Promise<Viewport> {
        const seoData = await getSEOData('home');

        return getMetadata(seoData, 'viewport');
    }
// -----------

export default async function Home() {
    return (
        <main>
            {/* <HeroSection /> */}
        </main>
    );
}