

import clsx from "clsx";
import Image from "next/image";

interface Props{
    size?: "small" | "medium" | "large";
    src: string;
    alt: string;
}

export const Avatar = ({size = "medium",src , alt}:Props) =>{
    let sizeStyle: string;

    switch (size) {
      
        case "small":
            sizeStyle = "w-[24px] h-[24px]";
            break;
        case "medium": // default
            sizeStyle = "w-[34px] h-[34]";
            break
        case "large":
            sizeStyle = "w-[50] h-[50]";
            break;
    }
    return(
        
        <div className={clsx(sizeStyle, "bg-gray-300 rounded-full relative")}>
            <Image 
                fill
                src={src}
                alt={alt}
                className="object-cover object-center rounded-full"
            />
        </div>
    )
}