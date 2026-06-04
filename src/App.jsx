// import Orb from './animate/Orb'
import { lazy, Suspense } from 'react'
import './App.css'
import Loader from './part/Loader'

// import Home from './Home'

const Home=lazy(()=>import('./Home'))

function App() {


  return (
    <div>  
     
    <div className='absolute'>
      <Suspense fallback={<Loader/>}>
    <Home/>
      </Suspense>
   
    </div>
    </div>
  )
}

export default App
