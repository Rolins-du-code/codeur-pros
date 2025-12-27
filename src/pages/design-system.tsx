//Component
import { Container } from "@/ui/components/container/container";
import { Layout } from "@/ui/components/layout/layout"

// design system
import { Avatar } from "@/ui/design-system/avatar/avatar";
import { Logo } from "@/ui/design-system/logo/logo";
import { Spinner } from "@/ui/design-system/spiner/spiners";
import { Typographie } from "@/ui/design-system/typographie/typographie";

export default function DesingSystem () {
    return(
        <>
        <Layout>
             <Container className=" py-10 space-y-20">
    
      <div className="flex items-center gap-2">
        {/* <Spinner /> */}
     
        <div className="space-y-2">
        <Typographie variante="caption2" weight="medium">
          Typographie
        </Typographie>
      
          <div className="flex items-center gap-2 p-5 border border-gray-400 rounded">
            <div className="pb-5 space-y-2">
              <Typographie variante="display">Nothing is impossible </Typographie>




            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Typographie variante="caption2" weight="medium"> 
            Spinners
          </Typographie>
          <div className="flex items-center gap-2 p-5 border border-gray-400 rounded">
            <Spinner size="small" />
            <Spinner  />
            <Spinner size="large" />
          </div>
        </div>
      </div>

        <div className="flex items-center gap-2 p-5 border border-gray-400 rounded">
          <Avatar size="small" src="/assets/images/dima-solomin-1xS-Oc_2cbM-unsplash - Copie.jpg"  alt="avatr de l'application" />
            <Avatar  src="/assets/images/dima-solomin-1xS-Oc_2cbM-unsplash - Copie.jpg" alt="avatr de l'application" />
            <Avatar size="large" src="/assets/images/dima-solomin-1xS-Oc_2cbM-unsplash - Copie.jpg" alt="avatr de l'application" />
       </div>

       <div className="flex items-center gap-2 p-5 border border-gray-400 rounded">
              <Logo size="vary-small" />
              <Logo size="small" />
              <Logo  />
                <Logo size="large" />
     
       </div>
             </Container>
        </Layout>
       
         
        </>
    )
}