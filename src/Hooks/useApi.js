import { useState,useEffect } from "react";

const useApi= (url)=>{

    const[product,setProducts]= useState([]);
    const[loading,setLoading]= useState(false);
    console.log(product);
      useEffect(()=>{
    setLoading(true);
    fetch(url)
    .then((data)=>data.json())
    .then((res)=>setProducts(res))
    .finally(()=>setLoading(false));
    },[url])

    return {product,loading};
}
export default useApi;

