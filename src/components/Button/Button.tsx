'use client'
import { NextPage } from "next";
import {useRouter} from  'next/navigation'

type Props = {
    text: string
    color?: 'blue' | 'red' | 'green'
}
const Button:NextPage<Props> = ({text,color}) => {
    const router = useRouter()
    return (
        <div  onClick={router.back} className={'text-white'}>
            <button className={`${color==='blue' 
                ? 'bg-blue-600'
                :color==='red' 
                    ? 'bg-red-600'
                    : color === 'green' 
                        ? 'bg-green-600'
                        : undefined} px-4 py-2`}>
                {text}
            </button>
        </div>
    )
}
export default Button

