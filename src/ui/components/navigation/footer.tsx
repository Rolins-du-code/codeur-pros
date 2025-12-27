
import { Typographie } from "@/ui/design-system/typographie/typographie"
import { Container } from "../container/container"
import Image from "next/image"
import { footerLinks } from "./app-links";
import { v4 as uuid } from "uuid";
import { ActiveLink } from "./active-link";
import { FooterLinks } from "@/types/app-links";
import { LinkTypes } from "@/lib/link-type";
import { SocialNetworkButtom } from "./social-network-button";

export const Footer = () =>{

    const currentYear = new Date().getFullYear();

    const footNavigationList = footerLinks.map((colomLinks) => (
        < FooterLink key={uuid()} data={colomLinks} />
    ))
 

    return(
        <div  className="bg-gray-950">
            <Container className="flex justify-between pt-16 ">
                <div className="flex flex-col items-center gap-1">
                    <Typographie variante="caption1" theme="white" weight="medium">
                        Formations Gratuites
                    </Typographie>
                    <Typographie variante="caption3" theme="gray">
                        Rejoin la communote 
                    </Typographie>
                    <a href="#/" target="_blank">
                        <Image 
                        src="/assets/images/logo.png" 
                        width={229}
                        height={216}
                        alt="codeurs-pro | github" />
                    </a>
                </div>
                <div className="flex gap-7">
                   {footNavigationList}
                </div>
            </Container>

            
            <Container className="pt-9  pb-11 space-y-11"> 
                <hr className="text-gray-800" />
                <div className="flex items-center justify-between">
                    <Typographie variante="caption4" theme="gray" className="pt-9">
                        {`Copyright c ${currentYear} | propulsed by`} 
                        {" "} 
                            <a href="#" className="underline">Rolins-du-code</a>
                        {` - codeurs-Pros SASU`}
                    </Typographie>
                    <div className="">
                        <SocialNetworkButtom theme="gray"/>
                    </div>
                </div>
            </Container>
        </div>
    )
}

interface footerLinkProps {
    data: FooterLinks[];
}

const FooterLink = ({data}: footerLinkProps) => {

    const linksList = data.links.map((link) => (
        //  <div key={uuid()}>{element.label}</div>
        <div key={uuid()}>
                       {link.type === LinkTypes.INTERNE && (
                        <ActiveLink key={uuid()} href={link.baseUrl}>{link.label}</ActiveLink>
                       )}
                       {link.type === LinkTypes.EXTERNE && (
                        <a href={link.baseUrl} target="_blank">{link.label}</a>
                       )}
                      
      
        </div>
     
    ))
    return(
        <div className="min-w-[190px] ml-[100px]">
            <Typographie theme="white" variante="caption2" weight="medium" className="pb-5">
                {data.label}
            </Typographie>
            <Typographie theme="gray" variante="caption3" className="space-y-4">
                {linksList}
            </Typographie>
        </div>
    )
}