import {defineStore} from 'pinia'
import {ref} from 'vue'
export const useAppStore=defineStore('app',()=>{const loading=ref(false);const error=ref<string|null>(null);const setLoading=(v:boolean)=>{loading.value=v};const setError=(m:string|null)=>{error.value=m};return{loading,error,setLoading,setError}})