import { Typographie } from "@/ui/design-system/typographie/typographie";
import clsx from "clsx";
import { useRouter } from "next/router"
import { RiHome3Line } from "react-icons/ri";
import { v4 as uuidv4 } from "uuid";
import { Container } from "../container/container";
import Link from "next/link";

export const BreadCrumbs = () =>{
    const router = useRouter();
    const asPath = router.asPath;
    const segments = asPath.split("/");
    const LastSegment = segments[segments.length-1];
    segments[0] = "accueil";
    

    const view = segments.map((path, index) => (
        <div key={uuidv4()}>
            <Link href={ index > 0 ? `/${segments.slice(1, index +1). join("/")}` : "/" }>
            <Typographie 
            variante="caption3" 
            component="span" 
            className={clsx(path !== LastSegment ? "text-gray-400" : "text-gray-800", "capitalize hover:text-gray animate")}>
               
                {path !== "accueil" ? path.replace(/-/g, " ") :  <RiHome3Line className="inline -mt-1" />}
            </Typographie>
            {path !== LastSegment && (
                   <Typographie variante="caption2" component="span" className="ml-2 text-gray-600">
                /
            </Typographie>
            )}
            </Link>
        </div>
    ))
    return <Container className="flex gap-2 py-7">{view}</Container>
}