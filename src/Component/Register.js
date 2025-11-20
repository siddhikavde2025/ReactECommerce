import { useState } from "react";

function Register(){

    const[err,setErr] = useState({});
    
    const[formdata,setFormData]=useState({
        name:'',
        email:'',
        password:'',
        dob:'',
        phone:'',
        address:'',
        con:'',
        subscription:false
    })
    function validate10Digit(phone){
        const regex = /^\d{10}$/;
        return regex.test(phone);
    }
    const onSubmitHandler=(event)=>{
        event.preventDefault();
        setErr({});
        console.log(formdata);
        if(formdata.name==='' || formdata.name === null){
            setErr({
                errName:'name cannot be blank'
            })
        }else if(formdata.email==='' || formdata.email === null){
             setErr({
                errName1:'email cannot be blank'
            })
        }else if(formdata.password.length<3 || formdata.password.length>9){
             setErr({
                errName2:'lenght should be in range 3 to 9'
            })
        }else if(formdata.phone.length!==10 || !validate10Digit(formdata.phone)){
             setErr({
                errName3:'phone number should be 10 digit'
            })
        }else if(formdata.subscription!==true){
             setErr({
                errName4:'Subscription is mandatory'
            })
        }
        else{
            console.log(formdata)
        }
    }
    const onChangeHandler=(event)=>{
        setFormData({
            ...formdata,//to store previous field data
            [event.target.name]:event.target.type === 'checkbox'?event.target.checked:event.target.value
        })
    }
    return(
    <>
     <p>This is Register component</p>
     <h1>Multiple Input Form</h1><br></br>
     <form onSubmit={onSubmitHandler}>
        <input type="text" name='name' value={formdata.name} onChange={onChangeHandler}/>
        {err.errName && <span style={{color:'red'}}>{err.errName}</span>}<br></br>

        <input type="email" name='email'  value={formdata.email} onChange={onChangeHandler}/>
        {err.errName1 && <span style={{color:'red'}}>{err.errName1}</span>}
        <br></br>

        <input type="password" name='password' value={formdata.password} onChange={onChangeHandler}/>
        {err.errName2 && <span style={{color:'red'}}>{err.errName2}</span>}
        <br></br>

        <input type="date" name='dob' value={formdata.dob} onChange={onChangeHandler}/><br></br>

        <input type="tel" name='phone' value={formdata.phone} onChange={onChangeHandler}/>
        {err.errName3 && <span style={{color:'red'}}>{err.errName3}</span>}
        <br></br>

        <textarea name='address' value={formdata.address} onChange={onChangeHandler}></textarea><br></br>
        <select name="con" value={formdata.con} onChange={onChangeHandler}>
        <option value="INDIA">INDIA</option>
        <option value="UK">UK</option>
        <option value="USA">USA</option>
        <option value="JAPAN">JAPAN</option>
        </select><br></br>
        <input type='checkbox' name='subscription' checked={formdata.subscription}
         onChange={onChangeHandler} />Subscription
         {err.errName4 && <span style={{color:'red'}}>{err.errName4}</span>}<br></br>
        <button>
            Submit
        </button>
     </form>
     <h1>{JSON.stringify(formdata)}</h1>
    </>
    );
}
export default Register;