import { Montserrat, Fira_Sans_Extra_Condensed} from "next/font/google";

export const montserrat = Montserrat({
    subsets: ["latin", "cyrillic"],
    weight: ["300", "400", "500","600", "700"],
});

export const fira_sans = Fira_Sans_Extra_Condensed({
    subsets: ["latin","cyrillic"],
    weight: "700"
})


