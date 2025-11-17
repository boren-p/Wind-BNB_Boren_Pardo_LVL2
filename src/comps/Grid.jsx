import React, { useContext } from 'react';
import { stays } from '../assets/stays';
import { FiltersContext } from '../context/Filters';

const Grid = () => {
    const { filtersApplied } = useContext(FiltersContext);

    const list = filtersApplied.filters.length
        ? filtersApplied.filters
        : stays;

    return (
        <div>
            <div className='my-10 h-10 w-full flex justify-between items-center'>
                <h1 className='font-bold text-3xl text-neutral-600'>Stays in finland</h1>
                <h3>{list.length<12?list.length:"+12"} stays</h3>
            </div>
            <div className='grid gap-5 grid-cols-1 w-full h-50 md:grid-cols-2 lg:grid-cols-3'>
                {list.map((stay) => (
                    <div key={stay.photo} className='flex flex-col h-85 w-full items-center justify-center'>
                    <div style= {{backgroundImage:`url(${stay.photo})`}} className='bg-[url(./images/disign/download.jpg)] bg-no-repeat bg-cover h-full w-full rounded-3xl'></div>
                    <div className='w-[95%]'>
                        <div className='flex justify-between items-center my-1'>
                            <div className='flex mt-1'>
                                {stay.superHost?<div className='px-2.5 mr-2 border rounded-[10px] text-[12px] font-bold items-center justify-end text-neutral-600 border-neutral-600 text-center'>SUPERHOST</div>:null}
                                <p className='text-neutral-400'>{stay.type}{stay.beds?` . ${stay.beds} beds`:null}</p>
                            </div>
                            <div className='flex items-center gap-0.5'>
                                <div>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" className="size-5 fill-[#ec5656] text-[#ec5656]">
                                        <path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                                    </svg>
                                </div>
                                <p className='text-neutral-600'>{stay.rating.toFixed(1)}</p>
                            </div>
                        </div>
                        <h3 className='font-bold text-neutral-600'>{stay.title}</h3>
                    </div>
                </div>
                ))}
            </div>
        </div>
    );
}

export default Grid;
