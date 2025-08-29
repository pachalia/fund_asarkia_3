import { type StaticImageData } from "next/image";


export interface I_Menu {
    link: string
    name: string
    image: StaticImageData | string
}