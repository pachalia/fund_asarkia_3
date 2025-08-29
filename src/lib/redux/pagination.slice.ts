import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Pagination {
    pages: number
    currentButton: number
    arrOfCurrButtons: any[]
    loading: boolean

}

const initialState: Pagination = {
    pages: 0,
    currentButton:1,
    arrOfCurrButtons: [],
    loading: true,
}


const paginationSlice = createSlice({
    name: 'posts',
    initialState,
    reducers:{
        set_loading: (state, action:PayloadAction<boolean>) =>{
            state.loading=action.payload
        },
        set_pages: (state, action:PayloadAction<number>) =>{
            state.pages=action.payload
        },
        set_current_button: (state, action:PayloadAction<number>) =>{
            state.currentButton=action.payload
        },
        set_arrOfCurrButtons: (state, action:PayloadAction<[]>) =>{
            state.arrOfCurrButtons=action.payload
        },
    },

})
export const {
    set_loading,
    set_current_button,
    set_pages,
    set_arrOfCurrButtons} = paginationSlice.actions
export default paginationSlice.reducer