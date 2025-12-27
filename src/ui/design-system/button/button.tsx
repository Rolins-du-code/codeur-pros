/* eslint-disable @typescript-eslint/no-unsafe-function-type */



import { IconProps } from "@/types/iconProps";
import clsx from "clsx";
import { Spinner } from "../spiner/spiners";
import { LinkType, LinkTypes } from "@/lib/link-type";
import Link from "next/link";

// definition des differente taille de variante des des icons et resiegne sur disponibilite d'un bouton ou l'etat dans le quel il se trouve 
interface Props {
    size?: "small" | "medium" | "large";
    variante?: "accent" | "secondary" | "outline" | "disabled" | "icon" | "succes";
    icon?: IconProps;
    iconTheme?: "accent" | "secondary" | "gray";
    iconPosition?: "left" | "right";
    disabled?: boolean;
    islodding?: boolean;
    children?:React.ReactNode;
    baseUrl?: string;
    linkType?: LinkType;
    action?: Function;
    type?: "button" | "submit";
    fullwith?: boolean;
}

export const Button = ({
    size ="medium",
    variante = "accent",
    icon,
    iconTheme ="accent",
    iconPosition ="right",
    disabled,
    islodding,
    children,
    baseUrl,
    fullwith = false,
    type = "button",
    linkType = "internal",
    action = () => {},

}:Props) => {
     let varianteStyle: string = "", 
         sizeStyle: string ="", 
         iconSize: number =0;
// definition d'un style spedifique pour les composant n]boputon que j'ai precedament declare en fct de la propriete variante le style variant
    switch (variante) {
        case "accent": // default
            varianteStyle = "bg-purple-600 hover:purple-400 text-white rounded-[10]";
            break;
        case "secondary":
            varianteStyle = "bg-purple-200 hover:bg-primary-300/50 text-purple-600 rounded-[10px]";
            break;
        case "outline":
            varianteStyle = "bg-white hover:gb-gray-400/50 border border-gray-500 text-gray-500 rounded-[10px]";
            break;
        case "disabled":
            varianteStyle = "bg-gray-400 border border-gray-500 text-gray-600 rounded-[10px] cursor-not-allowed";
           break;

         case "succes":
            varianteStyle = "bg-teal-400 hover:teal-400 text-white rounded-[10]";
           break;
        case "icon":
            if (iconTheme === "accent") { // DEfautl
                 varianteStyle = "bg-purple-600 hover:purple-400 text-white rounded-full"
            }
            if (iconTheme === "secondary") {
                 varianteStyle = "bg-purple-200 hover:bg-primary-300/50 text-purple-600 rounded-full";
             }
            if (iconTheme === "gray") {
                 varianteStyle = "bg-gray-700  text-white rounded-full";
            }
            break;
   
    }

    // je resweigne ici sur le style au niveau du size  
    switch (size) {
        case "small":
            sizeStyle = `text-caption3 font-medium ${variante === "icon" ? " flex items-center justify-center  w-[40px] h-[40px]" :  "px-[12px] py-[10px]"} `;
             iconSize = 15;
            break;
        case "medium": //default
            sizeStyle = `text-caption2 font-medium ${variante === "icon" ? "flex items-center justify-center w-[50px] h-[50px]" : "px-[16px] py-[13px]"}`;
             iconSize = 18;
            break;
        case "large":
            sizeStyle = `text-caption1 font-medium ${variante==="icon" ? "flex items-center justify-center w-[60px] h-[60px]" :"px-[22px] py-[18px]"}`
             iconSize = 20;
            break;
    
      
    }

    const buttomContent = (
        <>
            {islodding && (
               
                    <div className="absolute inset-0 flex items-center justify-center">
                    { variante === "accent" || variante ==="icon" || variante ==="disabled" ? ( 
                    <Spinner size="small" variante="white" />) : 
                    ( 
                    <Spinner size="small" />
                    )}
                     </div>
                
            
            )}

            <div className={clsx(islodding && "invisible")}>

            {icon && variante === "icon" ? <icon.icon size={iconSize} /> 
            : 
            <div className={clsx (icon && "flex items-center gap-1")}> 
            {icon && iconPosition === "left" && ( <icon.icon size={iconSize} /> )} 
            {children} {icon && iconPosition === "right" && ( <icon.icon size={iconSize} /> )} 
            </div>}
           </div>
        </>
       
    );
    // cette foction permet de d'executer la fonction action qui a ete declare et ce-la par le boutton
    const hardleClick = () => {
        if (action) {
            action();
        }
    }

    const buttomElement = (
         <button type={type}
        className={clsx(varianteStyle, sizeStyle,iconSize, islodding && "cursor-not-allowed", fullwith && "w-full", "relative animate")} 
        onClick={hardleClick}
        disabled = {disabled || islodding ? true : false}
        >
            {buttomContent}
         
        </button>
    );

    if(baseUrl){
        if (linkType === LinkTypes.EXTERNE) {
            return(
                  <a href={baseUrl} target="_blank">
                {buttomElement}
            </a>
            )
        }else{
            return(
                <Link href={baseUrl}>{buttomElement}</Link>
            )
        }
     
    }

    return buttomElement ; 
}