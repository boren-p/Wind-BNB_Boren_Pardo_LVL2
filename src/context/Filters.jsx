import { createContext, useReducer } from "react";
import { stays } from "../assets/stays";


export const FiltersContext= createContext()

const inState = {
    location: "",
    guests: 0,
    adultNumber:0,
    childNumber:0,
    filters:[]
};

function reducer(state, action){
    switch(action.type){
        case "setLocation":{
            return { ...state, 
              location: action.payload
            }
        }
        case "setGuests": {
            return {...state,
                guests: action.payload
            };
}
        case "adultInc":{
            return{
                 ...state,
                adultNumber:state.adultNumber + 1,
                guests:state.guests + 1
            }
        }
        case "adultDec":{
            if (state.adultNumber === 0) return state;
            return{
                ...state,
                adultNumber:state.adultNumber - 1,
                guests:state.guests - 1
            }
        }
        case "childInc":{
            return{
                 ...state,
                childNumber:state.childNumber + 1,
                guests:state.guests + 1
            }
        }
        case "childDec":{
            if (state.childNumber === 0) return state;
            return{
                ...state,
                childNumber:state.childNumber - 1,
                guests:state.guests - 1
            }
        }
        case "search": {
            const results = stays.filter(stay => {
            const matchesCity = state.location === stay.city;
            const matchesGuests = state.guests <= stay.maxGuests;
            return matchesCity && matchesGuests;
        });

            return {...state,
                filters: results 
            };
        }
        default:
            return state;
    }
}

export function FilterProvider({children}){
    const [state, dispatch]= useReducer(reducer,inState)
    return(
        <FiltersContext.Provider value={{filtersApplied:state, dispatch}}>
            {children}
        </FiltersContext.Provider>
    )
}