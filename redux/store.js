import { configureStore, createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY='english-everyday-v1';
const initialState={learnedWords:[],savedWords:[],quizResults:[]};
const learningSlice=createSlice({name:'learning',initialState,reducers:{
 markLearned(state,action){if(!state.learnedWords.includes(action.payload))state.learnedWords.push(action.payload);},
 toggleSaved(state,action){const word=action.payload;const i=state.savedWords.findIndex(w=>w.en.toLowerCase()===word.en.toLowerCase());if(i>=0)state.savedWords.splice(i,1);else state.savedWords.push(word);},
 addQuizResult(state,action){state.quizResults.push(action.payload);},
 hydrate(state,action){return {...initialState,...action.payload};},
 resetProgress(){return initialState;}
}});
export const {markLearned,toggleSaved,addQuizResult,hydrate,resetProgress}=learningSlice.actions;
export const store=configureStore({reducer:{learning:learningSlice.reducer}});
export async function restoreProgress(){try{const raw=await AsyncStorage.getItem(KEY);if(raw){const data=JSON.parse(raw);if(Array.isArray(data.learnedWords)&&Array.isArray(data.savedWords)&&Array.isArray(data.quizResults))store.dispatch(hydrate(data));}}catch(e){console.warn('Could not restore progress',e);}return store.subscribe(()=>{AsyncStorage.setItem(KEY,JSON.stringify(store.getState().learning)).catch(e=>console.warn('Could not save progress',e));});}
