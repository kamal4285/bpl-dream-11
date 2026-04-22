
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './components/homepage/banner/Banner'
import Navbar from './components/navbar/Navbar'
import Players from './components/players/Players'
import { ToastContainer } from 'react-toastify'

const fetchPlayer = async() => {
  const res = await fetch("/data.json") // ../..// strictly not follow. if apply like this, it locally run but when deploy that are not run beacuse the data place change to root folder when deploy.
  return res.json();
}

function App() {
  const playerPromise = fetchPlayer();

  const [coin, setCoin] = useState(50000);

  return (
    <>
      
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <Players playerPromise={playerPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>
      

      <ToastContainer></ToastContainer> //react tostify
    </>
  )
}

export default App
