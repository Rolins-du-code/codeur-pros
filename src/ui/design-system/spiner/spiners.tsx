/* eslint-disable @typescript-eslint/no-unused-vars */
import { clsx } from "clsx";
import { PiAtBold } from "react-icons/pi";

interface Props{
    size?: "small" | "medium" | "large";
    variante?: "purple-200" | "white";
}

export const Spinner = ({size = "medium", variante = "purple-200"}:Props) => { 
    let varianteStyle: string = "" , sizeStyle: string = "";

    switch (size) {
        case "small":
            sizeStyle = "w-5 h-5";
            break;
        case "medium": // default
            sizeStyle = "w-9 h-9";
            break;
        case "large":
            sizeStyle = "w-12 h-12";
            break;
        
      
    }

    switch (variante) {
        case "purple-200": // default
            varianteStyle = "text-purple-500";
            break;
        case "white": 
            varianteStyle = "text-white";
            break;
    }
    return(
        <svg
        role = "spinner"
        className={clsx(sizeStyle, "animate-spin")}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 25 25"
        >
            <circle className={clsx(varianteStyle, "opacity-20")}
            cx = "12"
            cy = "12"
            r = "10"
            stroke="currentColor"
            strokeWidth="4"
            ></circle>
            
            <path 
            className={clsx(varianteStyle, "opacity-70")}
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
        </svg>
    )// path est utilise pour mettre cette partie noit que nous observont 
}