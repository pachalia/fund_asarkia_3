import { NextPage } from "next";
import Card from "@/components/Card/Card";
import { Post } from "@/models/posts.model";

type Props = {
    posts: Post[]
}
const HeadPageBlogPosts: NextPage<Props> = ({posts}) => {
    return (
        <>
            <div className={"bg-blue-400"}>
                {posts.map((val, i) => (
                    <Card post={val} key={i} textColor={{ titleColor: '#1F5010' }} />
                ))}
            </div>
        </>
    );
};
export default HeadPageBlogPosts