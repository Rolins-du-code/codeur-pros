import { Container } from "@/ui/components/container/container"
import { Typographie } from "@/ui/design-system/typographie/typographie"
import Image from "next/image"
import { RiPlayCircleLine } from "react-icons/ri"

export const CurrentCourseCtaView = () => {
    return(
        <div className="bg-gray-300">
            <Container className="py-24 text-center">
                <Typographie variante="h2" component="h2" className="mb-2.5">
                    Formation React.js gratuit
                </Typographie>
                <Typographie variante="lead" component="h3" className="mb-5">
                    Apprendre a code l&apos;app des codeurs-pros
                </Typographie>
                <Typographie variante="caption3" component="p" theme="gray" className="mb-16">
                    Si tu veut une fornmation plus sexy que ton ex, suis cette formation complet !
                </Typographie>
                    <a href="" target="_blanck">
                        <div className="relative h-full z-10 flex flex-col items-center  gap-2  bg-gray-900  opacity-0  animate hover:opacity-95">
                            <RiPlayCircleLine size={43} />
                            <Typographie variante="caption2" theme="white" className="uppercase" weight="medium" >
                                Lire la formation
                            </Typographie>
                        </div>
                        <div className="relative bg-gray-400 rounded h-[626px]">
                            <Image fill src={"/assets/images/image.jpg"} alt="" className="object-cober object-center rounded" />
                        </div>
                    </a>
            </Container>
        </div>
    )
}