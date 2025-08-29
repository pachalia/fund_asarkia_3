'use client'
import { NextPage } from "next";
import { Provider } from "react-redux";
import { makeStore } from "@/lib/redux/store";
type Props = {
    children: React.ReactNode
}
const ReduxProvider:NextPage<Props> = ({children}) =>{
    return (
        <Provider store={makeStore()}>{children}</Provider>
    )
}
export default ReduxProvider