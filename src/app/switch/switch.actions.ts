import { createAction } from "@ngrx/store";


export const turnon=createAction('[Light] turn On');
export const turnoff=createAction('[Light] turn Off');
export const toggle=createAction('[Light] toggle')