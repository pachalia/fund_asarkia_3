import { Metadata, type NextPage } from "next";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Button from "@/components/Button/Button";
import { fira_sans } from "@/utils/font";
import { getPostById } from "@/utils/fetch_graphql";

type Props = {
    params: {id:string}
}
export async function generateMetadata({params:{id}}:Props):Promise<Metadata>{
    const post = await getPostById(+id)
    return {
        title: post?.title
    }
}
const Page:NextPage<Props> = async ({params:{id}}) => {
    if(isNaN(+id) || +id<=0){
        redirect('/')
    }
    const postDetail = await getPostById(+id)
    if(!postDetail){
        notFound()
    }
    return (
        <>
            {postDetail &&
                <div className={'w-11/12 m-auto bg-green-600'}>
                    <div className={'w-11/12 m-auto'}>
                        <div className={'py-3'}>
                            <h1 className={`text-center font-bold text-3xl pb-3 ${fira_sans.className} text-white`}>{postDetail.title}</h1>
                            <div className={'w-4/12 m-auto mb-5'}>
                                {postDetail.image &&
                                    <Image
                                        src={`https://andreypachalia.ru/static/${postDetail.image}`}
                                        width={300}
                                        height={300}
                                        alt=""
                                        style={{ objectFit: 'contain' }}
                                    />
                                }

                            </div>
                        </div>
                        <div className={'text-19px text-cyan-50'} dangerouslySetInnerHTML={{ __html: postDetail.post ? postDetail.post: '' }}></div>
                        <div className={'flex justify-center mb-3 mt-3'}><Button text={'Назад'} color={'blue'} /></div>
                    </div>
                </div>
            }
        </>
    )
}
export default Page




