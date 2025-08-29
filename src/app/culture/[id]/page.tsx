import { Metadata, NextPage } from "next";
import Card from "@/components/Card/Card";
import Pagination from "@/components/Pagination/Pagination";
import { redirect } from "next/navigation";
import { getPostsByType } from "@/utils/fetch_graphql";
import Posts from "@/components/PostsPageComponent/Posts";
import Link from "next/link";

type Props = {
    params: { id: string };
};
export const generateMetadata = ({params:{id}}:Props):Metadata => {
    return {
        title: `Культура и общество. Страница № ${id}`,
        description: `Общественная телестудия "Асаркьа" репортажи, новости, интервью из Абхазии. Розита Герман. Элеонора Гилоян. Марианна Котова.`,
        keywords: `Абхазия, сюжеты, репортажи, пресса, новости,  независимые СМИ, НПО, Культура в Абхазии, Общество в Абхазии Розита Герман, Элеонора Гилоян Марианна Котова.`
    }
}
const Culture: NextPage<Props> = async ({params:{id}}) => {
    if(isNaN(+id) || +id<=0){
        redirect('/culture/1')
    }
    const {data:posts,total} = await getPostsByType(3,6,(+id-1)*6)
    const pages = Math.ceil(total/6)
    const numberOfPages:number[] = []
    for (let i = 1; i <= pages; i++) {
        numberOfPages.push(i);
    }
    return (
        <>
            <div className={"w-11/12 m-auto bg-blue-400 hidden"}>
                {
                    posts.length > 0 && (
                        <div className={"flex flex-col overflow-y-auto"} style={{height: "70vh"}}>
                            <div
                                className={
                                    "md:flex justify-center flex-wrap "
                                }
                            >
                                {posts.map((val, i) => (
                                    <div
                                        key={i}
                                        className={"2xl:w-4/12 md:w-6/12"}
                                    >
                                        <div key={i}>
                                            <Card post={val} textColor={{titleColor:'#1F5010'}}></Card>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className={"m-auto"}> <Pagination link={"/culture"} _pages={pages} /> </div>
                        </div>
                    )
                }
                {numberOfPages.length > 0 && numberOfPages.map((val, i) =><Link key={i} href={`/culture/${val}`}/>)}
            </div>
            <Posts posts={posts} pages={pages} background={'bg-blue-400'} link={'/culture'} titleColor={'#1F5010'}/>
        </>
    );
};
export default Culture