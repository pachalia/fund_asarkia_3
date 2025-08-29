import { Post, PostDetail } from "@/models/posts.model";
import { cache } from "react";

const url = 'https://andreypachalia.ru/api'
const method = 'POST'
const headers = {
    "content-type": "application/json"
}
export const getPostById = cache(async (id:number):Promise<PostDetail | null> =>{
    return await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
            query: `{
                getPostById(id:${id}) {
                    id
                    title
                    image
                    post
                }
            }`
        }),
        cache: "no-cache"
    })
        .then(res=>res.json())
        .then(res=>res.data.getPostById)
        .catch((err)=>err.message)
})

export const getPostsByType = cache(async (postTypeId:number, first:number=3, offset:number=0):Promise<{data:Post[], total:number}> =>{
    return await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
            query: `{
                 getPostByType (limit:${first} offset:${offset} post_type: ${postTypeId}) {
                    total                    
                    data {                      
                        id
                        title
                        post_type
                        pre_post
                        small_image
                        created_at                      
                    }
                  }
                }`
        }),
        cache: "no-cache"
    })
        .then(res=>res.json())
        .then(res=>res.data.getPostByType)
        .catch(err=>err.message)

})

export const getPostsOnHeadPage = cache(async ():Promise<Post[]> =>{
    return await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
            query: `{
                getPostsOnHeadPage {
                    id
                    title
                    small_image
                    pre_post
                    post_type
                    created_at
                }
            }`
        }),
        cache: "no-cache"
    })
        .then(res=>res.json())
        .then(res=>res.data.getPostsOnHeadPage)
        .catch((err) =>err.message)
})

