import axios from "axios"
import {BASEURL}from "../config"


export const commonService = async(path,type,payload,getAccessTokenSilently)=>{

    console.log(BASEURL,path,type,payload)
    try{
        const token = await getAccessTokenSilently({
            audience:'http://localhost:5000/api',
        })
        console.log(token,"localtoken")
        const result = await axios({
            baseURL:BASEURL,
            url:path,
            method:type,
            data:payload,
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`
            }
        })
        return result

    }catch(error)
    {
        console.log(error)
    }
}
