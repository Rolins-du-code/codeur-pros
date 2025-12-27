import { LinkTypes } from "@/lib/link-type"
import { Container } from "@/ui/components/container/container"
import { Button } from "@/ui/design-system/button/button"
import { Logo } from "@/ui/design-system/logo/logo"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Image from "next/image"

export const CodeurProsSlackView = () => {
    return (
        <Container className="flex justify-between">
            <div className="flex flex-col justify-center max-w-2xl space-y-5">
                <div className="flex items-center gap-2">
                <Logo size="vary-small" />
                <Typographie variante="caption2" component="span" weight="medium">
                    Codeurs-pro
                </Typographie>
                </div>
                <Typographie variante="h2" component="h2">
                    Rejoins-nous sur le slack des Codeurs-pros
                </Typographie>

                <Typographie variante="body-lg" component="p" theme="gray" className="max-w-lg">
                   Rejoins-nous et obtient de l&apos;aide des conseils et pourquoi des nouveau potes !
                </Typographie>
                <Button baseUrl="#" linkType={LinkTypes.EXTERNE}>
                    Rejoindre le groupe d&apos;aode
                </Button>
            </div>
            <div className="relative w-[600px] h-[600px]">
                <Image fill src={"/assets/svg/file.svg"} alt="Groups reserve de singe codeur" />
            </div>
        </Container>
    )
}
