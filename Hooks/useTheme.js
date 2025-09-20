import { useContext } from "react";
import { ThemedContext } from "../Components/Contexts/ThemeContext";

export function useTheme(){
    const [isDark,setIsDark]=useContext(ThemedContext)

    return [isDark,setIsDark]
}