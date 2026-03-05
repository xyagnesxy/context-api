import { use } from "react";
import { createContext, useState } from "react";


const KartContext = createContext()

export function KartProvider ({children}){

    const [color, setColor] = useState("red")
    const toggleColor = () => {
       setColor("black")

    }

    return(
        <KartContext.Provider value={{color}}>
            {children}
        </KartContext.Provider>

    )
}

