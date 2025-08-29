import { NextPage } from "next";
import { Post } from "@/models/posts.model";
import Link from "next/link";
import Image from "next/image";

type Props = {
    post: Post;
    textColor?: {
        titleColor?: string
        titleHover?: string
        messageColor?:string
    },
    link?:string
};
const Card:NextPage<Props> = ({
                                  post:{title, created_at,small_image,pre_post, id},
                                  textColor,link}) => {
    const titleColor = textColor && textColor.titleColor ? `text-[${textColor?.titleColor}]` : 'text-lime-600'
    const messageColor = textColor && textColor.messageColor ? `text-[${textColor?.messageColor}]` : 'text-black'
    const titleHover = textColor && textColor.titleHover ? `hover:text-[${textColor?.titleHover}]` : 'hover:text-red-600'
    return (
            <div className={'w-11/12 m-auto'}>
                <div className={'mb-5'}>
                    <p className={`text-end font-bold ${titleColor}`}>{created_at}</p>
                    {link !== '/video' ? <Link className={`text-center block pb-6`}
                                              href={'/post/' + id}>
                        <h1 className={`pb-3 font-bold ${titleColor} ${titleHover}`}>{title}</h1>
                        {small_image &&
                            <Image className={'m-auto'} src={small_image} alt={''} width={200} height={100}
                            />}
                    </Link> : <div className={`text-center block`}>
                        <h1 className={`font-bold ${titleColor} ${titleHover}`}>{title}</h1>
                        {small_image &&
                            <Image className={"m-auto"} src={small_image} alt={""} width={200} height={100}
                            />}
                    </div>}
                    <div className={`px-3 ${messageColor}`} dangerouslySetInnerHTML={{ __html: pre_post }} ></div>
                </div>
            </div>

    )
}
export default Card
