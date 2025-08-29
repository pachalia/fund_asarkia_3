import { I_Menu } from "@/interfaces/menu.interface";
import fb from "../../../public/images/facebook.png";
import ig from "../../../public/images/ig.png";
import vk from "../../../public/images/vkontakte.png";
import tg from "../../../public/images/telegramm.png";

export const menu:I_Menu[] = [
    { link: '/', name: 'Главная',image:'' },
    { link: '/civil', name: 'Гражданские инициативы', image:'' },
    { link: '/culture', name: 'Культура и общество', image: '' },
    { link: '/blog', name: 'Блог', image: '' },
    { link: '/video', name: 'Видео', image: '' },
]

export const socNet:I_Menu[] = [
    { link: "https://www.facebook.com/asarkia.info", image: fb, name: "FACEBOOK", },
    { link: "https://www.instagram.com/asarkia", image: ig, name: "INSTAGRAM", },
    { link: "https://vk.com/asarkia", image: vk, name: "VK" },
    { link: "https://t.me/asarkia", image: tg, name: "TELEGRAMM" },
]