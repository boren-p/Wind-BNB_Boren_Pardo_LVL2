import React, { useState, useReducer, useContext } from 'react';
import { stays } from '../assets/stays';
import {OpenCloseModal} from '../context/OpenCloseModal';
import { FiltersContext } from '../context/Filters';

let cities = []
stays.forEach(stay=>{
    if(!(cities.includes(stay.city))){
        cities.push(stay.city)
    }
})

// const inState = {
//     location: null,
//     guests: 0,
//     adultNumber:0,
//     childNumber:0,
//     filters:[]
// };

// function reducer(state, action){
//     switch(action.type){
//         case "setLocation":{
//             return { ...state, 
//               location: action.payload
//             }
//         }
//         case "setGuests": {
//             return {...state,
//                 guests: action.payload
//             };
// }
//         case "adultInc":{
//             return{
//                  ...state,
//                 adultNumber:state.adultNumber + 1,
//                 guests:state.guests + 1
//             }
//         }
//         case "adultDec":{
//             if (state.adultNumber === 0) return state;
//             return{
//                 ...state,
//                 adultNumber:state.adultNumber - 1,
//                 guests:state.guests - 1
//             }
//         }
//         case "childInc":{
//             return{
//                  ...state,
//                 childNumber:state.childNumber + 1,
//                 guests:state.guests + 1
//             }
//         }
//         case "childDec":{
//             if (state.childNumber === 0) return state;
//             return{
//                 ...state,
//                 childNumber:state.childNumber - 1,
//                 guests:state.guests - 1
//             }
//         }
//         case "search":{
//             stays.forEach(stay=>{
//                 if(state.location==stay.city && state.guests>=stay.maxGuests){
//                     state.filters.push(stay)
//                 }
//             })
//             return{...state,
//                 filters:state.filters
//             }
//         }
//         default:
//             return state;
//     }
// }


const Modal = () => {
    let [dropD, setDropD] = useState (false);
    let {modal, setModal}=useContext(OpenCloseModal);
    const {filtersApplied: state, dispatch} = useContext(FiltersContext);

    return (
        <div className={modal?'fixed inset-0 z-10':'hidden fixed inset-0 z-10'}>
            <div className='absolute inset-0 bg-neutral-600 opacity-50'></div>
            <div className='absolute top-0 bg-white w-full z-20 h-[70%] md:h-[70%] p-5'>
                <div className='flex justify-between'>
                    <h3 className='font-bold text-neutral-600'>Edit your search</h3>
                    <h3 onClick={()=>{setModal(false)}} className='pr-2 font-bold text-2xl cursor-pointer'>X</h3>
                </div>
            <div>
                <div className='relative w-full h-30 my-5 rounded-2xl border border-neutral-200 shadow md:h-20 md:flex md:p-3 md:gap-2'>
                    <div className='flex flex-col w-full h-[50%] py-3 px-5 border-b border-neutral-200 rounded-t-2xl md:h-full md:w-[33%] md:py-1 md:border md:rounded-b-2xl'>
                        <label htmlFor="location" className='text-[12px] font-bold text-neutral-600'>LOCATION</label>
                        <input onFocus={()=>{setDropD(true)}} onBlur={()=>{setDropD(false)}} type="text" className='appareance-none' placeholder='Add a location' value={state.location} onChange={(e)=>dispatch({type:"setLocation", payload: e.target.value})}/>
                    </div>
                    <div className={dropD?'absolute bg-white w-full border border-neutral-200 rounded-b-2xl overflow-hidden md:w-[32.1%] md:border-none md:rounded-b-none md:top-21':'hidden absolute bg-white w-full border border-neutral-200 rounded-b-2xl overflow-hidden md:w-[32.1%] md:border-none md:rounded-b-none md:top-21'}>
                            {cities.map(city=><div key={city} onMouseDown={()=>{ dispatch({type:"setLocation", payload: city}); }} className='w-full h-10 hover:bg-neutral-300 py-2 px-5'>{city}</div>)}
                    </div>
                    <div className='flex flex-col w-full h-[50%] py-3 px-5 rounded-b-2xl md:h-full md:w-[33%] md:py-1 md:border border-neutral-200 md:rounded-t-2xl'>
                        <label htmlFor="guests" className='text-[12px] font-bold text-neutral-600'>GUESTS</label>
                        <input type="number" className='appareance-none' placeholder='Add guests number' value={state.guests} onChange={(e) => dispatch({ type:"setGuests", payload: Number(e.target.value) })}/>
                    </div>
                    <div className=' hidden h-full w-[33%] rounded-2xl md:flex items-center justify-center '>
                        <div onClick={()=>{setModal(false);dispatch({type:"search"})}} className='bg-[#ec5656] hover:bg-[#ec5656ab] h-10 w-40 rounded-2xl flex items-center justify-center gap-5 text-white cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"  stroke="currentColor" className="size-6 ">
                            <path d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                        <p>search</p>
                        </div>
                    </div>
                </div>
                <div className='flex'>
                    <div className='hidden w-[35%] md:flex'></div>
                <div className='h-60 w-50 p-4'>
                    <div>
                    <h3 className='font-bold text-neutral-600'>Adults</h3>
                    <h3 className='text-neutral-300 mb-2'>Ages 13 or above</h3>
                    <div className='flex gap-10 items-center'>
                        <button onClick={()=>{dispatch({type:"adultDec"})}} className='bg-neutral-300 hover:bg-[#ec5656] hover:text-white size-5 rounded flex items-center justify-center'>-</button>
                        <span className='font-bold'>{state.adultNumber}</span>
                        <button onClick={()=>{dispatch({type:"adultInc"})}} className='bg-neutral-300 hover:bg-[#ec5656] hover:text-white size-5 rounded flex items-center justify-center'>+</button>
                    </div>
                    </div>
                    <div className='mt-10'>
                    <h3 className='font-bold text-neutral-600'>Children</h3>
                    <h3 className='text-neutral-300 mb-2'>Ages 13 or above</h3>
                    <div className='flex gap-10 items-center'>
                        <button onClick={()=>{dispatch({type:"childDec"})}} className='bg-neutral-300 hover:bg-[#ec5656] hover:text-white size-5 rounded flex items-center justify-center'>-</button>
                        <span className='font-bold'>{state.childNumber}</span>
                        <button onClick={()=>{dispatch({type:"childInc"})}} className='bg-neutral-300 hover:bg-[#ec5656] hover:text-white size-5 rounded flex items-center justify-center'>+</button>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            <div onClick={()=>{setModal(false);dispatch({type:"search"})}} className='bg-[#ec5656] hover:bg-[#ec5656ab] h-10 w-40 rounded-2xl flex items-center justify-center gap-5 text-white absolute bottom-5 left-[35%] md:hidden cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"  stroke="currentColor" className="size-6 ">
                            <path d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                <p>search</p>
            </div>
            </div>
        </div>
    );}

export default Modal;

