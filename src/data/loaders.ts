import { filterBrand, getApiUrl, getEnv } from "@/lib/utils";
import qs from "qs";
import { getAuthToken } from "./services/get-token";

// Base
const baseUrl = getApiUrl();

async function fetchData(url: string, isOneButArray: boolean = true, isNotFullData: boolean = true) {
    const authToken = await getAuthToken();

    const headers = {
        method: "GET",
        headers: {
            "Content-Type": 'application/json',
            "Authorization": `Bearer ${authToken}`
        }
    }

    try {
        const response = await fetch(url, authToken ? headers : {});
        let data = await response.json();

        if (isNotFullData) {
            data = data?.data;
            
            if (isOneButArray) {
                data = data?.[0];
            }
        }
        
        return data
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}

// Global
export async function getBrandData() {
    const url = new URL('brands', baseUrl);

    url.search = qs.stringify({
        filters: {
            ...filterBrand()['brand']
        },
        populate: {
            contact_info: {
                populate: {
                    logo: {
                        populate: "*"
                    },
                    white_logo: {
                        populate: '*'
                    },
                    favicon: {
                        populate: '*'
                    },
                },
            },
            social_links: {
                populate: {
                    social_platform: {
                        populate: "*"
                    }
                }
            }
        },
        pagination: {
            limit: 1,
        }
    })

    return await fetchData(url.href)
}

export async function getSEOData(key: string) {
    const url = new URL('seo-pages', baseUrl);

    url.search = qs.stringify({
        filters: {
            slug: {
                $eq: key,
            },
            ...filterBrand()
        },
        populate: {
            seo_settings: {
                populate: {
                    openGraph: {
                        populate: "*"
                    },
                    metaImage: {
                        populate: '*'
                    }
                },
            },
            brand: {
                populate: '*'
            }
        },
        pagination: {
            limit: 1,
        }
    })
    
    return await fetchData(url.href)
}

// Component
// export async function getHomePage() {
//     const url = new URL("/api/home-page", baseUrl);

//     url.search = qs.stringify({
//         populate: {
//             blocks: {
//                 on: {
//                     "layout.hero-section": {
//                         populate: {
//                             image: {
//                                 fields: ["url", "alternativeText"],
//                             },
//                             link: {
//                                 populate: true,
//                             },
//                         },
//                     },
//                 },
//             },
//         },
//     });

//     return await fetchData(url.href);
// }