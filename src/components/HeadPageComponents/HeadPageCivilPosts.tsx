import { NextPage } from "next";
import Card from "@/components/Card/Card";
import { Post } from "@/models/posts.model";

type Props = {
    posts: Post[]
}
const HeadPageCivilPosts: NextPage<Props> =  ({posts}) => {
    return (
        <>
            <div
                className={
                    "lg:flex lg:justify-between m-auto bg-amber-400"
                }
            >
                {posts.map((val, i) => (
                    <div
                        key={i}
                        className={`${i === 0 ? "mr-5" : undefined} lg:w-6/12 lg:m-auto"  w-full`}
                    >
                        <Card post={val} textColor={{ titleColor: '#3E4AF4' }} />
                    </div>
                ))}
            </div>
        </>
    );
};
export default HeadPageCivilPosts