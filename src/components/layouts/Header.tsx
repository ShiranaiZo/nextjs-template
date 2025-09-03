
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { BrandType } from "@/lib/types";
// import { StrapiImage } from "../custom/StrapiImage";

import { BrandType } from "@/lib/types";

// interface HeaderProps {
//     data: BrandType
// }

export async function Header({ brandData }: { brandData: BrandType }) {
    return (
        <div className="flex items-center justify-between px-4 py-3 bg-white shadow-md dark:bg-gray-800">
            {/* <StrapiImage
                alt="Background"
                className="absolute inset-0 object-cover w-full h-full"
                height={data?.contact_info?.logo?.height}
                src={data?.contact_info?.logo?.url}
                width={data?.contact_info?.logo?.width}
            /> */}
        </div>
    );
}
