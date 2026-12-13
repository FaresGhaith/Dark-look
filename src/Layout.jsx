import { Outlet } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from './components/Footer/Footer'

function Layout({wish , cart , otherChangeamount , delpro , cat , GetSpaCatofpro , GetSpurl}) {
  return (
<>
<Header delpro={delpro} otherChangeamount={otherChangeamount} wish={wish} cart={cart} cat={cat} GetSpaCatofpro={GetSpaCatofpro} GetSpurl={GetSpurl} />
<Outlet/>
<Footer/>
</>
  )
}

export default Layout
