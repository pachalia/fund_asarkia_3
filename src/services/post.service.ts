import { ApolloClient, type ApolloError, InMemoryCache } from "@apollo/client";
import { Post, PostDetail } from "@/models/posts.model";
import {
    GET_POSTS_BY_TYPE,
    I_GET_POST_BY_TYPE,
} from "@/graphql/get-posts-by-type";
import { GET_POST_BY_ID, I_GET_POST_BY_ID } from "@/graphql/get-post-by-id";

// interface AllPost {
//     totalCount: number;
//     posts: Post[];
//     loading?: boolean;
//     error?: any;
// }
export class PostService {
    client = new ApolloClient({
        // uri: 'https://andreypachalia.ru/api',
        uri: 'http://localhost:3001/graphql',
        cache: new InMemoryCache(),
    });




    // getPostsOnHeadPage():Promise<{posts:Post[], loading: boolean, error:ApolloError | undefined}> {
  //   return new Promise((resolve, reject) => {
  //     graphqlClient
  //       .watchQuery<I_GET_POSTS_ON_HEAD_PAGE>({
  //         query: GET_POSTS_ON_HEAD_PAGE          
  //       })
  //       .subscribe({
  //         next: (res) =>
  //           resolve({
  //             posts: res.data.getPostsOnHeadPage,
  //             loading: res.loading,
  //             error: res.error,
  //           }),
  //         error: (err) => reject(err.message),
  //       });
  //   });
  // }

    getPostsByType(id: string, first?: number, offset?: number):Promise<{posts:Post[], totalCount:number, loading:boolean, error: ApolloError | undefined}> {
      
        return new Promise((resolve) => {
            this.client
                .watchQuery<I_GET_POST_BY_TYPE>({
                    query: GET_POSTS_BY_TYPE,
                    variables: {
                        first: first,
                        offset: offset,
                        id: {
                            id: +id,
                        },
                    },
                    fetchPolicy: "network-only"

                })
                .subscribe({
                    next: (res) => {
                        resolve({
                            posts: res.data.getPostByType.edges.map((val) => val.node),
                            error: res.error,
                            loading: res.loading,
                            totalCount: res.data.getPostByType.totalCount,
                        });
                    },
                    error: (err) => {
                        console.log(err)
                        // reject(err.message);
                    },
                });
        });
    }

    getPostById(id: number):Promise<{post:PostDetail | null, loading:boolean, error:ApolloError | undefined}> {
        return new Promise((resolve, reject) => {
            this.client
                .watchQuery<I_GET_POST_BY_ID>({
                    query: GET_POST_BY_ID,
                    variables: {
                        id: id,
                    },
                    fetchPolicy: 'no-cache'
                })
                .subscribe({
                    next: (res) =>
                        resolve({
                            post: res.data.getPostById,
                            loading: res.loading,
                            error: res.error,
                        }),
                    error: (err) => reject(err.message),
                });
        });
    }  
}
