import { createReducer, on } from "@ngrx/store";
import { toggle, turnoff, turnon } from "./switch.actions";

export interface ls{
    lightState:boolean,
    count:number
}

export const initial:ls={
    lightState:false,
    count:0
};

export const reducer=createReducer(
    initial,
    on(turnon,(state)=> ({
        ...state,
        lightState:true
    })),
    on(turnoff,(state)=> ({
        ...state,
        lightState:false
    })),
    on(toggle,(state)=>({
        ...state,
        lightState:false,
        count:state.count+1
    }))
)