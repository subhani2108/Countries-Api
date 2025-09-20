import { createContext, useState } from "react";

export const ThemedContext=createContext();


export function ThemeProvider({children}){
    const [isDark,setIsDark]=useState(JSON.parse(localStorage.getItem("isDarkMode")))
    // console.log(children);
    
    return <ThemedContext.Provider value={[isDark,setIsDark ]}>
        {children}
    </ThemedContext.Provider>
}