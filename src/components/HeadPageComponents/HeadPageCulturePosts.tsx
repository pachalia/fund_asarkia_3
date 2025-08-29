import { type NextPage } from "next";
import Card from "@/components/Card/Card";
import { Post } from "@/models/posts.model";

type Props = {
    posts: Post[]
}
const HeadPageCulturePosts:NextPage<Props> =  ({posts}) => {
    return (
        <>
            <div
                className={
                    "lg:flex lg:justify-between m-auto bg-emerald-400"
                }
            >
                {posts.map((val, i) => (
                    <div
                        key={i}
                        className={`${i === 0 ? "mr-5" : undefined} lg:w-6/12 lg:m-auto"  w-full`}
                    >
                        <Card post={val} textColor={{ titleColor: '#33492D' }} />
                    </div>
                ))}
            </div>
        </>
    );
}
export default HeadPageCulturePosts