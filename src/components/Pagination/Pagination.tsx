'use client'
import { NextPage } from 'next';
import { useEffect, useState } from 'react';
import styles from './Pagination.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as domain from "domain";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hook";
import { set_arrOfCurrButtons, set_current_button, set_loading, set_pages } from "@/lib/redux/pagination.slice";

const Pagination: NextPage<{ _pages: number; link?: string;}> = ({
  _pages,
  link
}) => {
  const {pages,currentButton,arrOfCurrButtons} = useAppSelector(state => state.pagination)
  const dispatch = useAppDispatch()
  //Set number of pages
  const numberOfPages: number[] = [];
  for (let i = 1; i <= pages; i++) {
    numberOfPages.push(i);
  }
  const path = usePathname();
  const id =  path.split('/').pop();

  useEffect(() => {
    dispatch(set_pages(_pages))
    let tempNumberOfPages: any[] = [...arrOfCurrButtons];
    const dots = '...';
    if (numberOfPages.length <= 6) {
      tempNumberOfPages = numberOfPages;
    } else if (numberOfPages.length===7) {
      if(currentButton>=1 && currentButton<=3){
        tempNumberOfPages=[1,2,3,4,dots, numberOfPages.length-1, numberOfPages.length]
      }else if (currentButton===4){
        tempNumberOfPages=[1,2,3,4,5, dots, numberOfPages.length]
      }else if(currentButton===5 || currentButton===6 || currentButton===numberOfPages.length) {
        tempNumberOfPages=[1,2,dots, 4,5,6,numberOfPages.length]
      }

    }else if(numberOfPages.length>7) {
      if(currentButton>=1 && currentButton <=3){
        tempNumberOfPages=[1,2,3,4,dots, numberOfPages.length-1, numberOfPages.length]
      }else{
        if(currentButton-1===3){
          tempNumberOfPages=[1,2,3,4,5,dots,numberOfPages.length-1, numberOfPages.length]
        }else if(currentButton===numberOfPages.length){
          tempNumberOfPages=[1,2,dots,currentButton-2,currentButton-1,currentButton]
        }else if(currentButton===numberOfPages.length-1){
          tempNumberOfPages=[1,2,dots,currentButton-1, currentButton, currentButton+1]
        }else if(currentButton===numberOfPages.length-2){
          tempNumberOfPages=[1,2,dots,currentButton-1,currentButton,currentButton+1,currentButton+2]
        }else if(currentButton===numberOfPages.length-3){
          tempNumberOfPages=[1,2,dots,currentButton-1,currentButton,currentButton+1,currentButton+2,currentButton+3]
        }else{
          tempNumberOfPages=[1,2,dots,currentButton-1,currentButton,currentButton+1,dots,numberOfPages.length-1,numberOfPages.length]
        }
      }
    }


    // @ts-ignore
    dispatch(set_arrOfCurrButtons(tempNumberOfPages));

    dispatch(set_current_button(id ? +id : currentButton ));
  }, [currentButton, pages]);

  return (
    <div className={'mb-5 relative'} >
      <div
        className={`flex items-center justify-center mt-10`}
      >
        <Link
          href={`${link}/${
            currentButton !== 1 ? currentButton - 1 : currentButton
          }`}
          className={`${currentButton === 1 ? styles.disabled : ''} ${
            styles.prev_next
          }`}
          onClick={() => {
            dispatch(set_loading(true))
            dispatch(set_current_button(currentButton - 1));
          }}
        >
          Пред
        </Link>
        {arrOfCurrButtons.map((val, index: number) => {
          return val !== '...' && val !== currentButton ? (
            <Link
              href={`${link}/${val !== '...' ? val : currentButton}`}
              key={index}
              className={`${
                currentButton === val ? styles.active : styles.pagination
              }`}
              onClick={() => {
                dispatch(set_loading(true))
                dispatch(set_current_button(val));
              }}
              style={{ marginLeft: index === 0 ? 25 : 0 }}
            >
              {val}
            </Link>
          ) : (
            <div
              key={index}
              className={`${currentButton === val ? styles.active : null} ${
                styles.dot_style
              }`}
            >
              {val}
            </div>
          );
        })}
        <Link
          href={`${link}/${
            currentButton !== pages ? currentButton + 1 : currentButton
          }`}
          className={`${currentButton === pages ? styles.disabled : ''} ${
            styles.prev_next
          }`}
          onClick={() => {
            dispatch(set_loading(true))
            dispatch(set_current_button(currentButton + 1));
          }}
        >
          След
        </Link>
      </div>
    </div>
  );
};

export default Pagination;
