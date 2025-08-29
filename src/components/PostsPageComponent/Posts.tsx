"use client";
import { NextPage } from "next";
import { Post } from "@/models/posts.model";
import Card from "@/components/Card/Card";
import Pagination from "@/components/Pagination/Pagination";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hook";
import { set_loading } from "@/lib/redux/pagination.slice";
import { useEffect } from "react";
import Loading from "@/components/Loading/Loading";

type Props = {
    posts: Post[]
    pages: number
    background: string
    titleColor:string
    link:string
}
const Posts:NextPage<Props> = ({posts,pages,background,titleColor, link}) => {
    const {loading} = useAppSelector(state => state.pagination)
    const dispatch = useAppDispatch()
    useEffect(() => {
        dispatch(set_loading(false))
    }, []);
    return (
        <>
            {!loading &&
                <div className={`w-11/12 m-auto ${background}`}>
                    {
                       posts && posts.length > 0 && (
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
                                                <Card post={val} textColor={{ titleColor }} link={link}/>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className={"m-auto"}><Pagination link={link} _pages={pages} /></div>
                            </div>
                        )
                    }
                </div>
            }
            {loading && <div className={'flex justify-center'}><Loading/></div>}
        </>
    )
}
export default Posts