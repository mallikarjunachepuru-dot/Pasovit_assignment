
import {create} from 'zustand'


export const useUserStore=create((set,get)=>({
    user:null,
    loading:false,

    signup:async({fullName,email,password,confirmPassword})=>{
        
    }
    
}))