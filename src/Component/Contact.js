import { useState } from "react";

function Contact(){
    const[username,setUsername]=useState('');
    const onChangeHandler = (event)=>{
        setUsername(event.target.value)
    }
    const onSubmitHandler =(event)=>{
        event.preventDefault();
        console.log(username);
    }
    return(
    <>
    <p>This is contact component</p>
    <form onSubmit={onSubmitHandler}>
        <input type='text'
        onChange={onChangeHandler}/>
        <button>Submit</button>
        <p>{username}</p>
    </form>
    </>
    );
}
export default Contact;