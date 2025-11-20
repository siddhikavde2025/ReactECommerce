import { NavLink, Outlet } from "react-router-dom";
import { useContext } from "react";
import { Themecontext } from "../Context/Themecontext";
import light from '../Icons/light_mode_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg';
import dark from '../Icons/dark_mode_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg';

function Navbar(){
    const {theme:theme1,setTheme}= useContext(Themecontext);
       console.log(theme1);

       let myStyle = {};
       if(theme1 === 'light'){
        myStyle={
            background:'#00cccc'
        }
       }else if(theme1 === 'dark'){
         myStyle={
            background:'#0099cc'
        }
       }

    return(
    <>
    <header>
        <nav className="navbar navbar-expand-sm navbar-light" style={myStyle}
        // onClick={()=>
        // {setTheme('dark')}
        // }
        >
            <div className="container-fluid">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        {/* <a className="nav-link active" href="/home">Home</a> */}
                        <NavLink className='n' to={"/home" }>Home</NavLink>
                    </li>
                    <li className="nav-item">
                        {/* <a className="nav-link" href="/about">About</a> */}
                        <NavLink className='n' to={"/about"}>About</NavLink>
                    </li>
                    <li className="nav-item">
                        {/* <a className="nav-link" href="/contact">Contact</a> */}
                        <NavLink className='n' to={"/contact"}>Contact</NavLink>
                    </li>
                    <li className="nav-item">
                        {/* <a className="nav-link" href="/login">Login</a> */}
                        <NavLink className='n' to={"/login"}>Login</NavLink>
                    </li>
                    <li className="nav-item">
                        {/* <a className="nav-link" href="/register">Register</a> */}
                        <NavLink className='n' to={"/register"}>Register</NavLink>
                    </li>
                    <li className="nav-item">
                        {/* <a className="nav-link" href="/product">Products</a> */}
                        <NavLink className='n' to={"/product"}>Products</NavLink>
                    </li>
                    {
                        theme1 === 'light'
                        ?(
                        <img src= {dark}
                        onClick={()=>setTheme('dark')}/>
                        )
                        :(
                        <img src= {light}
                            onClick={()=>setTheme('light')}/>
                        )

                    }
                </ul>
            </div>
        </nav>
    </header>
    <main>
        <Outlet />
    </main>
    
    </>
    );
}
export default Navbar;