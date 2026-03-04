import { useState } from "react"
import Navabar from "./components/Navabar"
import Hero from "./components/Hero"
import Trustedby from "./components/Trustedby"
import Services from "./components/Services"

const App = () => {

  const [theme,setTheme] = useState(localStorage.getItem('theme')?localStorage.getItem('theme'):'light')

  return (
    <div className="dark:bg-black relative">
      <Navabar theme={theme} setTheme={setTheme}/>
      <Hero/>
      <Trustedby/>
      <Services/>
    </div>
  )
}

export default App