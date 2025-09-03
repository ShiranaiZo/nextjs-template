import { getMetadata} from "@/lib/utils";
import { Metadata, Viewport } from "next";
import { getSEOData } from "@/data/loaders";
import ProfileSectionAbout from "@/components/profile/ProfileSectionAbout";
import ProfileSectionMilestone from "@/components/profile/ProfileSectionMilestone";
import ProfileSectionProduction from "@/components/profile/ProfileSectionProduction";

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

export default async function Profile() {
    return (
        <>
            <ProfileSectionAbout />
            <ProfileSectionMilestone />
            <ProfileSectionProduction />
        </>
    );
}