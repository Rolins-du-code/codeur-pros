// import { Children, Component } from "react";
import clsx from 'clsx';

interface Props {
    variante?:
    "display"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "lead"
    | "body-lg"
    | "body-base"
    | "body-sm"
    | "caption1"
    | "caption2"
    | "caption3"
    | "caption4";
    
    children: React.ReactNode;
    theme?: "black" | "gray" | "white" | "primary" | "secondary" | "danger" | "success" | "warning";
    weight?: "regular" | "medium";
    className?: string;
    component?: "h1"| "h2" | "h3" | "h4" | "h5" | "span" | "div" | "p";
}

export const Typographie = ({
    variante="h3",
    children,
    component: Component="div",
    theme ="black",
    weight = "regular",
    className,
}:Props) =>{

    let varianteStyle: string = "" , coloStyle: string = "";
    switch (variante) {
        case "display":
           varianteStyle = "text-8xl"; 
            break;
        case "h1":
            varianteStyle = "text-7xl";
            break;   
        case "h2":
            varianteStyle = "text-6xl";
            break;
        case "h3": //default
            varianteStyle = "text-5xl";
            break;
        case "h4":
            varianteStyle = "text-4xl";
            break;
        case "h5":
            varianteStyle = "text-3xl";
            break;
        case "lead":
            varianteStyle = "text-2xl";
            break;

        case "body-lg":
            varianteStyle = "text-lg";
            break;
        case "body-base": //
            varianteStyle = "text-base";
            break;
        case "caption1": 
            varianteStyle = "text-caption1";
            break;
        case "caption2": 
            varianteStyle = "text-caption2";
            break;
        case "caption3": //
            varianteStyle = "text-caption3";
            break;
        case "caption4": //
            varianteStyle = "text-caption4";
            break;

    }


            switch (theme) {
                case "black": // Default
                   coloStyle ="text-gray" 
                    break;
                case "gray":
                   coloStyle ="text-gray-700" 
                    break;
                case "white":
                   coloStyle ="text-white" 
                    break;
                case "primary":
                   coloStyle ="text-primay" 
                    break;
               case "secondary":
                   coloStyle ="text-secondary" 
                    break;
                 case "danger":
                   coloStyle ="text-alert-danger" 
                    break;
                 case "success":
                   coloStyle ="text-alert-success" 
                    break;
                 case "warning":
                   coloStyle ="text-alert-warning" 
                    break;
            }
    return(
        <Component className={clsx(varianteStyle,coloStyle, weight === "medium" && "font-medium", className)}>{children}</Component>
    )
}