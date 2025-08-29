import { NextPage } from "next";
import { montserrat } from "@/utils/font";
import HeadPageBlogPosts from "@/components/HeadPageComponents/HeadPageBlogPosts";
import HeadPageCivilPosts from "@/components/HeadPageComponents/HeadPageCivilPosts";
import HeadPageCulturePosts from "@/components/HeadPageComponents/HeadPageCulturePosts";
import { headPageSeo } from "@/seo/seo";
import { getPostsOnHeadPage } from "@/utils/fetch_graphql";
import { Post } from "@/models/posts.model";




export const metadata = headPageSeo
const Home: NextPage = async () => {
    const posts = await getPostsOnHeadPage()
    console.log(posts)

    const blog:Post[] = posts.filter(val =>val.post_type==='Блог Надежды Венедиктовой')
    const civil:Post[] = posts.filter(val=>val.post_type==='Гражданские инициативы')
    const culture:Post[] = posts.filter(val=>val.post_type==='Культура и общество')
    return (
        <>
            <div className={`w-10/12 m-auto mb-12`}>
                <p className={`${montserrat.className} text-lg`}>
                    <span className={"font-bold pl-10"}>Фонд «Асаркьа» </span>
                    создан в 2010 году для информационной поддержки различных
                    гражданских инициатив, направленных на развитие и укрепление
                    демократических институтов в Абхазии. В фокусе нашей работы
                    поддержка проектов экологической направленности, разработка
                    механизмов по соблюдению и защите прав женщин, сохранение
                    мультикультурной среды в Абхазии. Наша цель – правовое,
                    гуманное общество, в котором защищены интересы всех наших
                    граждан!
                </p>
            </div>
            <div className={"w-11/12 m-auto md:flex justify-between"}>
                <div
                    className={"lg:w-4/12 md:w-6/12 md:overflow-y-auto md:h-half-screen h-full w-full mr-5"}
                >
                    {!!blog.length && <HeadPageBlogPosts posts={blog}/>}
                </div>
                <div
                    className={"lg:w-8/12 md:w-6/12 md:overflow-y-auto md:h-half-screen h-full"}
                >
                    {civil.length > 0 && <HeadPageCivilPosts posts={civil}/>}
                    {culture.length > 0 && <HeadPageCulturePosts posts={culture}/>}
                </div>
            </div>
        </>
    );
};
export default Home