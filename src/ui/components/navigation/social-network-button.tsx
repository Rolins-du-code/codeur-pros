
import { Button } from "@/ui/design-system/button/button"
import { footSosialNertworkLink } from "./app-links"
import { v4 as uuidv4 } from "uuid";
import clsx from "clsx";
import { RiFacebookBoxFill } from "react-icons/ri";

interface Props{
    theme?: "gray" | "accent" | "secondary"
    ClassName?: string;
}

export const  SocialNetworkButtom = ({ClassName,theme ="accent"}: Props) => {

    
    const icoList = footSosialNertworkLink.map((socialNetwork) =>(
        <Button 
        key={uuidv4()} 
        variante="icon" 
        iconTheme= {theme} 
        icon={{icon: socialNetwork.icon ? socialNetwork.icon : RiFacebookBoxFill}}
        baseUrl={socialNetwork.baseUrl}
        linkType={socialNetwork.type}
        />
    ))
    return(
        <div className={clsx(ClassName, "flex items-center ml-[50px] gap-2.5 cursor-auto")}>
            {icoList}
        </div>
    )
}