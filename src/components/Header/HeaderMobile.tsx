'use client'
import { NextPage } from "next";
import { menu, socNet } from "@/components/Header/menu";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const HeaderMobile:NextPage = () => {
    const [menuOpen, setMenuOpen] = useState<boolean>(false)
    const [menuSocNet, setMenuSocnet] = useState<boolean>(false)
    const path = usePathname()
    const id = path.split('/').pop()
    return (
        <div className={'bg-gradient-to-r from-gradient-green-start to-gradient-green-end via-gradient-green-stop w-full h-10'}>
            <div className={'flex justify-between items-center h-full'}>
                <div onClick={() =>{setMenuSocnet(false); setMenuOpen(!menuOpen)}}
                    className={'text-2xl font-bold text-white relative cursor-pointer'}>
                    Меню {!menuOpen ? <span>&equiv;</span> : <span>&times;</span>}
                    {menuOpen &&
                        <div className={'absolute text-black flex flex-col w-56 text-base bg-[#ebebeb] text-center'}>
                            {menu.map((val, i) =>
                                <Link
                                    className={path===`${val.link}/${id}` || path === val.link ? 'text-red-600' : undefined}
                                    href={val.link==='/'? '/': `${val.link}/1`} key={i}>
                                    {val.name}
                                </Link>)}
                        </div>
                    }
                </div>
                <div
                    className={'text-2xl font-bold text-white relative cursor-pointer'}
                    onClick={()=>{setMenuOpen(false); setMenuSocnet(!menuSocNet)}}>
                    Соц. Сети {!menuSocNet ? <span>&equiv;</span> : <span>&times;</span>}
                    {menuSocNet &&
                        <div className={'absolute text-black flex flex-col w-56 text-base bg-[#ebebeb] text-center right-0'}>
                            {socNet.map((val, i) => <Link target={'_blank'} href={val.link} key={i}>{val.name}</Link>)}
                        </div>}
                </div>
            </div>

        </div>
    )

}
export default HeaderMobile