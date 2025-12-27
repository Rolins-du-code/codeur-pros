import { CallToActionView } from "@/ui/design-system/call-to-action.view/call-to-action.view"
import { CodeurProsSlackView } from "./component/codeur-pros-slack/codeurs-pros-slack.view"
import { CurrentCourseCtaView } from "./component/current-course-cta/current-course-cta"
import { FeaturedVuew } from "./component/featured/featured.view"
import { HighLightListView } from "./component/highlight-list/highlight-list.view"
import { HiroTopWiew } from "./component/hiro-top/hiro-top.view"

export const LandingPageView = () => {
    return (
        <>
            <HiroTopWiew />
            <FeaturedVuew />
            <CodeurProsSlackView />
            <CurrentCourseCtaView />
            <HighLightListView />
            <CallToActionView />
        </>
    )
}