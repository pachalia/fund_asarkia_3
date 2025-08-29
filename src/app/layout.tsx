import type { Metadata, NextPage } from "next";
import "../styles/globals.scss";
import Header from "@/components/Header/Header";
import { montserrat } from "@/utils/font";
import ReduxProvider from "@/components/Redux/ReduxProvider";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    metadataBase: new URL("https://andreypachalia.ru"),
    icons: {icon: "https://andreypachalia.ru/favicon.svg"},
    description: `Общественная телестудия "Асаркьа" сюжеты, репортажи, новости, интервью из Абхазии. А так же блог Надежды Венедиктовой.`,
    keywords: `Абхазия, сюжеты, репортажи, пресса, новости, видео, независимые СМИ, НПО, блог, Надежда Венедиктова`,
    openGraph: {
        type: "website",
        url: "https://andreypachalia.ru",
        title: "Asarkia",
        siteName: "Асаркьа",
        images: [
            {
                url: "/static/og/og1.jpg",
                type: "image/jpeg",
                width: 1200,
                height: 630,
            },
        ],
    },
};

type Props = {
  children:React.ReactNode
}


const RootLayout:NextPage<Props> = ({children}) =>{
    const headersList = headers().get('x-url');
    const query = headersList?.split('?')
    query && query?.length >1 && redirect(query[0].replace('http://localhost:3000', 'https://andreypachalia.ru'))
    return (
      <html lang={"ru"}>
        <body className={`${montserrat.className} mt-5`}>
        <ReduxProvider>
        <div className={'w-10/12 flex justify-between m-auto items-center flex-wrap mb-6'}>
            <Header/>
        </div>
        {children}
        </ReduxProvider>
        </body>
      </html>
  )
}

export default RootLayout
