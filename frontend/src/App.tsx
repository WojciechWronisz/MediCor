import { useIsMobile } from './hooks/useIsMobile'
import DesktopApp from './desktop/DesktopApp'
import MobileApp from './mobile/MobileApp'
import InfoScreen from './info/InfoScreen'
import { useInfoPage } from './info/useInfoPage'

export default function App() {
  const isMobile = useIsMobile()
  const infoPage = useInfoPage()
  if (infoPage) return <InfoScreen pageId={infoPage} mobile={isMobile} />
  return isMobile ? <MobileApp /> : <DesktopApp />
}
