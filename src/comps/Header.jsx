import React, { useState, useContext } from 'react';
import { OpenCloseModal } from '../context/OpenCloseModal';

const Header = () => {
    let {setModal} = useContext(OpenCloseModal)
    return (
        <div className='flex flex-col justify-between gap-5 w-full mt-10 md:flex-row md:items-center'>
            <img src="./images/icons/logo-f7862584.png" alt="wind-bnb logo" className='h-7 w-35 mb-5 md:mb-0'/>
            <div onClick={()=>{setModal(true)}} className='flex w-full justify-center md:justify-end'>
                <div className='flex h-20 w-100 rounded-3xl shadow-md border-2 border-neutral-100'>
                    <div className='flex h-full w-[40%] items-center justify-center text-neutral-400'>Add location</div>
                    <div className='flex h-full w-[40%] items-center justify-center text-neutral-400 border-x-2 border-neutral-100'>Add guests</div>
                    <div className='flex h-full w-[20%] items-center justify-center'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"  stroke="currentColor" className="size-6 text-[#ec5656]">
                            <path d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
