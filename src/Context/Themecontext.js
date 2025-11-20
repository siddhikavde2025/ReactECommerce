import { createContext, useState } from "react";

export const Themecontext = createContext();

const ThemeProvider =(props)=>{
    const[theme,setTheme] = useState('light');
    return(
        <Themecontext.Provider value={{theme,setTheme}}>
            {props.children}

        </Themecontext.Provider>
    )
}

export default ThemeProvider;

// #33cca6
// #33cccc

// #666699
// #996680

// #00cccc
// #0099cc