import './App.css'

import Navbar from './components/Navbar/Navbar'
import TravelEntry from './components/TravelEntry/TravelEntry'

function App() {
  return (
    <>
      <Navbar />
      <div className='App-container'>
        <TravelEntry />
      </div>
    </>
  )
}

export default App
