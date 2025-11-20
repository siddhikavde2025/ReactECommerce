import { useSearchParams } from "react-router-dom";

function Login(){
    const[searchParams,setSearchParam]=useSearchParams();
    console.log(searchParams.get('name'))
    console.log(searchParams.get('email'))
    return(
    <>
     <p>This is Login component</p>
      <p>{searchParams.get('name')}</p>
       <p>{searchParams.get('email')}</p>
     <button onClick={()=>{
        setSearchParam({name:'Sid',email:searchParams.get('email')})
     }}>Change</button>
    </>
    );
}
export default Login;