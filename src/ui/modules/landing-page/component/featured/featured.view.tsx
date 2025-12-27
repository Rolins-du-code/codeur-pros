import { Container } from "@/ui/components/container/container"
import { Typographie } from "@/ui/design-system/typographie/typographie";
import { v4 as uuid } from "uuid";
import Image from "next/image";
import { Button } from "@/ui/design-system/button/button";
import { RiArrowRightLine } from "react-icons/ri";
import { SocialNetworkButtom } from "@/ui/components/navigation/social-network-button";

interface FeaturesListInterface {
         imagePath: string,
        imageAlt: string,
        title: string,
        description: string,
}

const featuresData: FeaturesListInterface[] = [
    {
        imagePath: "/assets/svg/file.svg",
        imageAlt: "illustration",
        title: "Resource",
        description: "Consulter et partage des ressource pur dev",
    },

    {
        imagePath: "/assets/images/manete.jpg",
        imageAlt: "illustration",
        title: "Entrainement",
        description: "Entrainte toi a devenir meilleur et trouve de l'inspiration",
    },

    {
        imagePath: "/assets/images/logo.png",
        imageAlt: "illustration",
        title: "Visibiliter",
        description: "Ecpose tes prjets et cree des oportunites",
    },

    {
        imagePath: "/assets/images/logo.png",
        imageAlt: "illustration",
        title: "Relation",
        description: "Connecte-toi avec des devs et booster ta carriere",
    },
];


export const FeaturedVuew = () =>{
    const featuredList = featuresData.map((feature) =>(
        <div key={ uuid () } className="flex flex-col items-center justify-center bg-white rounded p-7 overflow-hidden">
            <div className="relative w-[130px] h-[130px] rounded-full mb-6 p-10 ">
                <Image fill 
                src={feature.imagePath} 
                alt={feature.imageAlt} 
                className="object-scale-down blur-2xl"/>

                <Image fill 
                src={feature.imagePath} 
                alt={feature.imageAlt} 
                className="object-scale-down"/>
            </div>
            <Typographie variante="lead" component="h3" weight="medium" className="text-center mb-2.5">
                {feature.title}
            </Typographie>
            <Typographie variante="body-base" component="p" theme="gray"className="text-center">
                {feature.description}
            </Typographie>
        </div>
    ))

    return <div className="bg-gray-300">
            <Container className="grid grid-cols-12 gap-24 py-24">
                <div className="col-span-7 grid grid-cols-2 gap-7">{featuredList}</div>
                <div className="flex flex-col justify-between col-span-5 gap-10">
                    <div>
                        <Typographie variante="h2" component="h2" className="mb-5">
                            L'endroit le plus cool pour les developpeur
                        </Typographie>
                        <Typographie variante="body-lg" component="p" theme="gray" className="mb-8">
                            Du partage, des connaissances et des formations notre app gere tout ça pour toi.
                            Rejoint la communaute et grimpe en grade. lest's go! 

                        </Typographie>
                        <Button  variante="secondary" baseUrl="/#" icon={{icon:RiArrowRightLine}} iconPosition="right">Commencer</Button>
                    </div>
                    <div>
                         <Typographie variante="caption3" component="div" className="mb-4 ml-[60px]" theme="gray">
                            Nos reseaux sociaux
                        </Typographie>
                        <SocialNetworkButtom  />
                    </div>
                </div>
            </Container>
        </div>;
    
}