import { Container } from "@/ui/components/container/container"
import { Box } from "@/ui/design-system/box/box"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Link from "next/link"
import Image from "next/image"
import { LoginForm } from "./login-form"
import { FormsType } from "@/types/form"

interface Props{
    form: FormsType
}

export const LoginView = ({form}: Props) =>{
    return(
           <div className="">
        <Container className="grid grid-cols-2 gap-20 mb-32 ">
            <div className=" flex items-center">
                <div className="relative w-full h-[531px] ">
                    <Image fill src="/assets/images/avatar2.jpeg" alt="d'ESCRIPTION DE L'utilisation" className="object-scale-down rounded" />
                </div>
            </div>
            <div className="flex items-center ">
                <Box padding_y="py-5" >
                    <div className="flex  justify-between">
                            <Typographie variante="h5" component="h1">
                                Connexion
                            </Typographie>

                            <div className="flex gap-2 ml-18 pt-2">
                            <Typographie variante="caption4" component="h2" theme="gray">
                                Tu n&apos;as pas de compte ?
                            </Typographie>

                              <Typographie variante="caption4" component="span" theme="primary" className="text-purple-500">
                                <Link href="/connexion/inscription">S&apos;inscrire</Link>
                            </Typographie>
                            </div>
                    </div>
                    <LoginForm form={form} />
                </Box>
            </div>
        </Container>
       </div> 
    )
}