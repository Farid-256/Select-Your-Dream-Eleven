import { Suspense, useState } from 'react'
import './App.css'
import AvavilablePlayers from './components/AvavilablePlayers'
import Bannar from './components/Bannar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SelectedPlayers from './components/SelectedPlayers'

const fetctPlayers = async () => {
  const res = await fetch('/player.json')
  return res.json()
}
const playersPromise = fetctPlayers()

function App() {
  const [toggle, setToggle] = useState(true)
  const [avaliableBalance, setAvaliableBalance] = useState(1000000000)
  const [purchasedPlayer, setPurchasedPlayer] = useState([])



  const handleAvailable = () => {
    setToggle(true)
  }

  const handleSelected = () => {
    setToggle(false)
  }

  const removePlayer = (p) => {
    const filteredData = purchasedPlayer.filter(play => play.id !== p.id)
    setPurchasedPlayer(filteredData)

    setAvaliableBalance(avaliableBalance + p.price)
  }


  return (
    <>
      <Navbar avaliableBalance={avaliableBalance}></Navbar>
      {
        toggle === true ? <Bannar></Bannar> : ''
      }

      <div className='w-[90%] mx-auto flex items-center justify-between py-10'>
        <h3 className='text-2xl font-bold'> {toggle === true ? 'Available Players' : `Selected Players(${purchasedPlayer.length}/6)`} </h3>
        <div>
          <button onClick={handleAvailable} className={`${toggle === true ? 'bg-amber-400' : ''} px-5 py-2 rounded-l-xl text-blue-800 border border-gray-200 border-r-0 cursor-pointer`}>Available</button>

          <button onClick={handleSelected} className={`px-5 py-2 rounded-r-xl text-blue-800 border border-gray-200 border-l-0 cursor-pointer ${toggle === false ? 'bg-amber-400' : ''}`}>Selected <span>({purchasedPlayer.length})</span></button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback={<h1 className='text-center text-6xl font-bold'>Loading...</h1>}>
          <AvavilablePlayers setPurchasedPlayer={setPurchasedPlayer} purchasedPlayer={purchasedPlayer} avaliableBalance={avaliableBalance} setAvaliableBalance={setAvaliableBalance} playersPromise={playersPromise}></AvavilablePlayers>
        </Suspense> : <SelectedPlayers removePlayer={removePlayer} purchasedPlayer={purchasedPlayer}></SelectedPlayers>
      }



      <Footer></Footer>
    </>
  )
}

export default App
