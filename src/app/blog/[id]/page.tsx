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
        title: `Блог. Страница № ${id}`,
        description: "Надежда Венедиктова. Блог.",
        keywords: 'Блог, Венедиктова, Надежда Венедиктова'
    }
}
const Blog: NextPage<Props> = async ({params:{id}}) => {
    if(isNaN(+id) || +id<=0){
        redirect('/blog/1')
    }
    const {data:posts,total} = await getPostsByType(1,6,(+id-1)*6)
    const pages = Math.ceil(total/6)
    const numberOfPages:number[] = []
    for (let i = 1; i <= pages; i++) {
        numberOfPages.push(i);
    }
    return (
        <>
            <div className={"w-11/12 m-auto bg-amber-400 hidden"}>
                {
                    posts.length > 0 && (
                        <div className={"flex flex-col overflow-y-auto"} style={{ height: "70vh" }}>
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
                                            <Card post={val} textColor={{ titleColor: '#3E4AF4' }}></Card>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className={"m-auto"}><Pagination link={"/blog"} _pages={pages} /></div>
                        </div>
                    )
                }
                {numberOfPages.length > 0 && numberOfPages.map((val, i) =><Link key={i} href={`/blog/${val}`}/>)}
            </div>
            <Posts posts={posts} pages={pages} background={'bg-amber-400'} titleColor={'#3E4AF4'} link={'/blog'} />
        </>
    );
};
export default Blog