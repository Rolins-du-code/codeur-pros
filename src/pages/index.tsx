// import { Container } from "@/ui/components/container/container";
import { Layout } from "@/ui/components/layout/layout";
import { Seo } from "@/ui/components/seo/seo";
import { LandingPageContainer } from "@/ui/modules/landing-page/landing-page.container";
// import { Footer } from "@/ui/components/navigation/footer";
// import { Navigation } from "@/ui/components/navigation/navigation";
// import { Avatar } from "@/ui/design-system/avatar/avatar";
// import { Button } from "@/ui/design-system/button/button";
// import { Logo } from "@/ui/design-system/logo/logo";
// import { Spinner } from "@/ui/design-system/spiner/spiners";
// import { Typographie } from "@/ui/design-system/typographie/typographie";
// // import { Typographie } from "@/ui/design-system/typographie/typographie";
// import {  RiUser6Fill,  } from "react-icons/ri";

export default function Home() {
  return (

    <>
        <Seo title="codeurs Pros" description="application de partage et de communication entre les developpeur" />
    <Layout isDisplayBreadcrumbs = {false}>
      <LandingPageContainer />
    </Layout>
   </>

  );
}
