import { useForm } from "react-hook-form";

function About(){
    const{register,handleSubmit,formState:{errors}} =useForm();
    const myonSubmit = (data)=>{
        console.log(data);
    }
    console.log(errors);
    return(
    <>
     <form onSubmit={handleSubmit(myonSubmit)}>
        <input
        {...register('fname',{required:"Can not be blank",maxLength:{
            value:10,
            message:"Should be 10"
        },
        minLength:{
            value:3,
            message:"Greater than 3"
        }
        })}/>
         {errors.fname && <span style={{color:'red'}}>{errors.fname.message}</span>}
        <br/><br/>

        <input
        {...register('lname',{required:'Can not be blank'})}/>
        {errors.lname && <span style={{color:'red'}}>{errors.lname.message}</span>}<br/><br/>
        <input type="email"
        {...register('email')}/><br/><br/>

        <input type="password"
        {...register('password',{required:"Can not be blank",
            pattern:{
                value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message:"Password must be at least 8 characters and include a combination of uppercase letters, lowercase letters, and numbers"
            }
        })}/>{errors.password && <span style={{color:'red'}}>{errors.password.message}</span>}<br/><br/>
        <input type="number"
        {...register('age',{required:'Can not be blank',
            min:{value:18,
                message:"minimum age is 18"
            },
        max:{value:65,
            message:"maximum age is 65"
        }
        })}/>
        {errors.age && <span style={{color:'red'}}>{errors.age.message}</span>}<br/><br/>
        <textarea 
        {...register('address')}
        /><br/>
        <select {...register('country')}>
            <option value='USA'>USA</option>
            <option value='Japan'>Japan</option>
            <option value='UK'>UK</option>
        </select><br/><br/>

        <input type="checkbox"
        {...register('subscribe')}/><br/>

        <button>Submit</button>
     </form>
    </>
    );
}
export default About;