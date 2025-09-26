import './App.css'
import mountFuji from "../public/images/mont_fuji.jpg"

import Navbar from './components/Navbar/Navbar'
import TravelEntry from './components/TravelEntry/TravelEntry'
import data from "./data"

function App() {
  const dataComponets = data.map((entry) => {
    return <TravelEntry
      key={entry.id}
      img={entry.img}
      title={entry.title}
      country={entry.country}
      googleMapsLink={entry.googleMapsLink}
      dates={entry.dates}
      text={entry.text}
    />
  })

  console.log(dataComponets);

  return (
    <>
      <Navbar />
      <div className='App-container'>
        {dataComponets}
      </div>
    </>
  )
}

export default App
