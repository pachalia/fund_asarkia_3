"use client";
import {type NextPage } from "next";
import logo from "../../../public/images/logo.png";
import fb from "../../../public/images/facebook.png";
import ig from "../../../public/images/ig.png";
import vk from "../../../public/images/vkontakte.png";
import tg from "../../../public/images/telegramm.png";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import HeaderDesktop from "@/components/Header/HeaderDesktop";
import HeaderMobile from "@/components/Header/HeaderMobile";
import Navigation from "@/components/Header/Navigation";

const Header: NextPage = () => {
    type SOCNET = {
        link: string;
        image: StaticImageData;
        name: string;
    };
    const socNet: SOCNET[] = [
        {
            link: "https://www.facebook.com/asarkia.info",
            image: fb,
            name: "Facebook",
        },
        {
            link: "https://www.instagram.com/asarkia",
            image: ig,
            name: "Instagram",
        },
        { link: "https://vk.com/asarkia", image: vk, name: "Вконтакте" },
        { link: "https://t.me/asarkia", image: tg, name: "Telegramm" },
    ];

    const [matches, setMatches] = useState<boolean>(false);
    useEffect(() => {
        setMatches(window.matchMedia("(max-width: 640px)").matches);
        window
            .matchMedia("(max-width: 640px)")
            .addEventListener("change", (e) => setMatches(e.matches));
    }, []);

    return (
        <>
            {matches ? <HeaderMobile/> : <HeaderDesktop><Navigation/></HeaderDesktop>}
        </>
    );
};
export default Header;
