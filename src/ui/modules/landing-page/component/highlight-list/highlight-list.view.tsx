import { Container } from "@/ui/components/container/container"
import { Button } from "@/ui/design-system/button/button"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Image from "next/image"
import { RiArrowRightLine, RiCheckboxCircleLine } from "react-icons/ri"

export const HighLightListView = () =>{
    return(
        <Container className="py-24 space-y-10">
            <div className="flex justify-center gap-24">
                <div className="w-[520px] h-[350px] relative mt-10">
                    <Image fill src={"/assets/svg/window.svg"} alt="image infdicative" />
                </div>
                <div className="max-w-md space-y-7">
                    <Typographie variante="h3" component="h2">
                        De novise a developpeur en un clin d&apos;oeil !
                    </Typographie>
                    <div className="space-y-3">
                        <ListPoint>Progresse rapidement.</ListPoint>
                        <ListPoint>Inspire-toi.</ListPoint>
                        <ListPoint>Gagne de l&apos;assurence.</ListPoint>
                    </div>
                    <div className="relative">
                        <Button baseUrl="/#" icon={{icon: RiArrowRightLine }} iconPosition="right">
                            Let&apos;s go
                        </Button>
                    </div>
                </div>
            </div>

                    <div className="flex flex-row-reverse justify-center gap-24">
                <div className="w-[520px] h-[350px] relative mt-10">
                    <Image fill src={"/assets/svg/window.svg"} alt="image infdicative" />
                </div>
                <div className="max-w-md space-y-7">
                    <Typographie variante="h3" component="h2">
                       Booste ta carriere de developpeur
                    </Typographie>
                    <div className="space-y-3">
                        <ListPoint>Partage tes projets, et obtien des feetbacks.</ListPoint>
                        <ListPoint>Connecte-toi, elargis ton reseau pro!</ListPoint>
                        <ListPoint>Reste inspire, motive avec notre communote.</ListPoint>
                    </div>
                    <div className="relative">
                        <Button baseUrl="/#" variante="secondary" icon={{icon: RiArrowRightLine }} iconPosition="right">
                           Demarrer
                        </Button>
                    </div>
                </div>
            </div>
          
        </Container>
    )
}

interface Props {
    children: React.ReactNode;
}

const ListPoint = ({children}: Props) =>{
    return (

        <div className="flex items-center gap-2">
             <RiCheckboxCircleLine size={24} className="mt-1 text-secondary" color="text-secondary" />
              <Typographie variante="body-lg" component="span">
                 {children}
              </Typographie>
        </div>
    )
}