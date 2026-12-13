import Info from "./Info/Info"
import Logo from "./Logo/Logo"
import Nav from "./Nav/Nav"


function Header({wish , cart , otherChangeamount , delpro , cat , GetSpaCatofpro , GetSpurl}) {
  return (
    <div className='Header'>
      <Info/>
      <Logo delpro={delpro} otherChangeamount={otherChangeamount} cart={cart}/>
       <Nav wish={wish} cat={cat} GetSpaCatofpro={GetSpaCatofpro} GetSpurl={GetSpurl} />
    </div>
  )
}


export default Header
