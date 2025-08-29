import { NextPage } from "next";
import logo from "../../../public/images/logo.png";
import Image from "next/image";
import { socNet } from "@/components/Header/menu";
import Link from "next/link";

type Props = {
    children:React.ReactNode
}
const HeaderDesktop:NextPage<Props> = ({children}) => {
    return (
        <>
            <Image className={'mb-8'} src={logo} alt={"logo"} />
            <div className={
                '2xl:text-3xl ' +
                'xl:text-2.5-xl' +
                ' lg:text-2xl ' +
                'md:text-sm font-bold bg-gradient-green-end text-white animate-bounce md:block hidden'}
            >
                ОБЩЕСТВЕННАЯ ОРГАНИЗАЦИЯ
            </div>
            <div className={"flex items-center justify-between 2xl:w-2/12 xl:w-3/12 lg:w-4/12 md:w-5/12 sm:w-6/12"}>
                {socNet.map((val, i) =>
                    <Link
                        key={i}
                        target={'_blank'} href={val.link}
                        className={`w-12 h-12 flex items-center 
                                   justify-center rounded-full 
                                  ${
                            i === 0
                                ? "bg-[#3b5998]"
                                : i === 1
                                    ? "bg-[#7a14b2]"
                                    : i === 2
                                        ? "bg-[#4c6c91]"
                                        : "bg-[#25a3e0]"
                        }`}>
                        <Image src={val.image} priority={false} alt={""} />
                    </Link>)}
            </div>
            {children}
        </>
    )
}

export default HeaderDesktop