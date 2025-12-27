


interface Props{
    size?: "vary-small" | "small" | "medium" | "large";
}

export const Logo = ({size = "medium"}:Props) =>{
    let sizeLogo: number;

    switch (size) {
        case "vary-small":
            sizeLogo = 34;
            break;
        case "small":
            sizeLogo = 61;
            break;
        case "medium": // default
            sizeLogo = 88;
            break;
        case "large":
            sizeLogo = 140;
            break;
    
    
    
    
       
    }
    return(
      
        
            <div>
                <svg width={sizeLogo} viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">

  
                   <defs>
                     <pattern id="imgPattern" patternUnits="userSpaceOnUse" width="400" height="400">
                     <image href="data:image/jpeg;base64,REPLACE_PAR_BASE64" x="0" y="0" width="400" height="400"/>
                     </pattern>
                    </defs>

 
                       <circle cx="200" cy="200" r="180" fill="url(#imgPattern)" />

 
                        <path d="M200,100 C240,160 320,160 280,280 C240,360 160,360 120,280 C80,180 160,140 200,100 Z"
                            fill="rgba(255,255,255,0.7)" />
                </svg>

            </div>
        
    )
}