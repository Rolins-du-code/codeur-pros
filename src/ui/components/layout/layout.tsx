
import { Navigation } from "../navigation/navigation"
import { Footer } from "../navigation/footer"
import { BreadCrumbs } from "../breadcrumbs/breadcrumbs"

interface Props{
    children?: React.ReactNode;
    isDisplayBreadcrumbs?: boolean;
}


export const Layout = ({children, isDisplayBreadcrumbs = true}: Props) =>{
    return(
        <>
        <Navigation />
        { isDisplayBreadcrumbs &&  <BreadCrumbs />}
            {children}
        <Footer />
        </>
    )
}