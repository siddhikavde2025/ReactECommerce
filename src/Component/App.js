import { useEffect,useState } from "react";
import Cardlist from "./Cardlist";
import useApi from "../Hooks/useApi";
function App(){

    //const[products,setProducts]= useState([]);
    const[url,setUrl]=useState('http://localhost:3000/product');
    const{product:products,loading:load} = useApi(url);
    // const[cnt,setCnt]=useState(0);

    //  useEffect(()=>{
    // fetch(url)
    // .then((data)=>data.json())
    // .then((res)=>setProducts(res));
    // },[url])

    // useEffect(()=>{
    // fetch('http://localhost:3000/product')
    // .then((data)=>data.json())
    // .then((res)=>setProducts(res));
    // },[cnt])

    console.log(products);
    console.log('render');

    return(
        <>
        <h1 style={{textAlign:'center',color:'purple'}}>Ecommerce App</h1>
        {/* <button onClick={()=>setCnt(cnt+1)}>CallApi</button> */}
        <div className="btn1">
            <button className="btn btn-success"
            onClick={()=>setUrl('http://localhost:3000/product')}>All</button>
            <button className="btn btn-danger"
            onClick={()=>setUrl('http://localhost:3000/product?category=Watch')}>Watch</button>
            <button className="btn btn-primary"
            onClick={()=>setUrl('http://localhost:3000/product?category=SmartPhone')}>Smartphone</button>
            <button className="btn btn-info"
            onClick={()=>setUrl('http://localhost:3000/product?category=Laptop')}>Laptop</button>
            <button className="btn btn-warning"
            onClick={()=>setUrl('http://localhost:3000/product?category=TV')}>TV's</button>
            <br/>
            {
               load && <div class="spinner-border text-danger"></div>
            }

        </div>
        <Cardlist products1 ={products}/>
        </>
    )
}
export default App;