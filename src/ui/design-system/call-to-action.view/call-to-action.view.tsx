import { Container } from "@/ui/components/container/container"
import { Typographie } from "../typographie/typographie"
import { Button } from "../button/button"
import { LinkTypes } from "@/lib/link-type"
import Image from "next/image"

export const CallToActionView = () =>{
    return(
        <div className="relative overflow-hidden bg-purple-500">
            <Container className="flex justify-center py-20">
                <div className="relative z-10 max-w-4xl space-y-5 mr-[100px]">
                    <Typographie variante="h2" component="h2" theme="white">
                        N&apos;attent pas pour developper tes competences...
                    </Typographie>
                    <div>
                    <Button variante="succes" baseUrl="#/" linkType={LinkTypes.EXTERNAL}>
                        Formation reactjs gratuite
                    </Button>
                    </div>
                </div>
                <div className="">
                    <Image width={310} height={310} src="/assets/svg/window.svg" alt="photo ilustrative"
                    className="absolut -bottom-[620px] " />
                </div>
            </Container>
        </div>
    )
}