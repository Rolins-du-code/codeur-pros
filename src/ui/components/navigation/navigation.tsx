import { Button } from "@/ui/design-system/button/button"
import { Logo } from "@/ui/design-system/logo/logo"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import { Container } from "../container/container"
import Link from "next/link"
import { ActiveLink } from "./active-link"

type Props = object

export const Navigation = ({}:Props) =>{
    return(
        <div className="border-b-2 border-gray-300">
            <Container className="py-1.5 flex items-center justify-between gap-12">
                <Link href="/">
                    <div className="flex items-center gap-3.5">
                        <Logo />
                        <div className="flex flex-col ">
                            <div className="text-gray font-extrabold text-[24px]">
                                Codeurs-Pro
                            </div>
                            <Typographie variante="caption4" theme="gray" component="span" >
                            <span className="size-0.5 text-gray-400"> Trouve ton inspiration et reçois des feetback !</span>
                            </Typographie>
                        </div>
                    </div>
                </Link>

                <div className="flex item-cemnter gap-7">
                    <Typographie variante="caption3" component="div" >
                        <div className="flex items-center gap-7 mt-2">
                        <ActiveLink href="/design-system">Design system</ActiveLink>
                        <Link href="">Projets</Link>
                        <Link href="">Formation</Link>
                        <Link href="">Contact</Link>
                        </div>
                    </Typographie>
                    <div className="flex items-center gap-2">
                        <Button size="small" variante="secondary" baseUrl="/connexion">Connexion</Button>
                        <Button size="small" baseUrl="/connexion/inscription">Rejoindre</Button>
                    </div>
                </div>
            </Container>
        </div>
    )
}