import { useState } from "react"
import Navbar from "./Components/Navbar"
import NewsBorad from "./Components/NewsBorad"

function App() {
  const [catagory, setCatagory] = useState("general")
  const [country, setCountry] = useState("us")
  const [search, setSearch] = useState("")

  return (
    <>
      <Navbar
        setCatagory={setCatagory}
        setCountry={setCountry}
        onSearch={setSearch}
      />

      <NewsBorad catagory={catagory} country={country} search={search} />
    </>
  )
}

export default App
