import { Container } from "@/ui/components/container/container"
import { Box } from "@/ui/design-system/box/box"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Link from "next/link"
import Image from "next/image"
import { ForgetPasswordForm } from "./forget-password.form"
import { FormsType } from "@/types/form"

interface Props{
    form: FormsType
}
export const ForgetPasswordView = ({form}: Props) =>{
    return   (
            <div className="">
            <Container className="grid grid-cols-2 gap-20 mb-32 ">
                <div className=" flex items-center">
                    <div className="relative w-full h-[531px] ">
                        <Image fill src="/assets/images/avatar3.jpeg" alt="d'ESCRIPTION DE L'utilisation" className="object-scale-down rounded" />
                    </div>
                </div>
                <div className="flex items-center ">
                    <Box padding_y="py-5" >
                        <div className="flex  justify-between">
                                <Typographie variante="h5" component="h1">
                                    Mot de passe perdu
                                </Typographie>
    
                                <div className="flex gap-2 ml-18 pt-2">
                        
                                  <Typographie variante="caption4" component="span" theme="primary" className="text-purple-600">
                                    <Link href="/connexion">connexion</Link>
                                </Typographie>
                                </div>
                        </div>
                        <ForgetPasswordForm form={form} />
                    </Box>
                </div>
            </Container>
           </div> 
        )
}