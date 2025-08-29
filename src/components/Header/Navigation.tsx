import {type NextPage } from "next";
import { menu } from "@/components/Header/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { montserrat } from "@/utils/font";

const Navigation:NextPage = () => {
    const path = usePathname()
    const id = path.split('/').pop()
    return(
        <div
            className={'bg-gradient-to-r from-gradient-green-start to-gradient-green-end ' +
                'via-gradient-green-stop w-full h-10 flex items-center justify-between ' +
                'text-white font-bold'}>
            {menu.map((val, i) =>
                <Link
                    className={`2xl:text-2xl xl:text-xl lg:text-lg md:text-sm text-xs
                    ${path ===val.link+'/'+id || path === val.link ? 'text-red-600': 'hover:text-black'} ${montserrat.className}`}
                    href={val.link==='/' ? '/' : `${val.link}/1`}
                    key={i}>
                    {val.name.toUpperCase()}
                </Link>
            )}
        </div>
    )
}

export default Navigation