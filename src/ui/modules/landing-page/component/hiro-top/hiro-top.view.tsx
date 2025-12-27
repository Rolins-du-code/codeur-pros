import { Container } from "@/ui/components/container/container"
import { Button } from "@/ui/design-system/button/button"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Image from "next/image"

export const HiroTopWiew = () =>{
    return(
        <Container className="relative pt-40 pb-52 overflow-hidden">
            <div className="w-full max-w-2xl space-y-5 left-0 mr-[300]">
                <Typographie variante="display" component="h1" className="mx-w-lg ">
                    Rejois les codeurs-Pros!
                </Typographie>
                <Typographie variante="body-lg" component="p" theme="gray" className="mx-w-lg ">
                    Ici, on ne se pas prend la tete , mais on code comme des betes !
                    Rejoins notre tribut de Codeur-Pros, partage tes Projets
                    les plus foux et fait toi de nouveau amis developpeurs.
                </Typographie>
                <div className="flex space-x-5 p-2.5">
                    <Button baseUrl="">Commence</Button>
                    <Button baseUrl="" variante="secondary">En savoir plus</Button>
                </div>
            </div>
            <Image
            src="/assets/images/image.jpg"
            alt="illustration d'un fuse pour materialiser l'evolution du level des developpeur front-end et petaitre back-end "
            width={311}
            height={396}
            className="absolute top-0  right-0 z-0"
            />
        </Container>
    )
}