
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/daisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOptins from './components/pricingOptions/PricingOptins';
import ResultCharts from './components/ResultCharts/ResultCharts';
import MarksChart from './components/MarksChart/MarksChart';
import axios from 'axios';
const PricingPromise = fetch('/public/pricingData.json').then(res => res.json());
const marksPromise = axios.get('MarksData.json')
function App() {
 

  return (
    <>
 <header>
    <NavBar></NavBar>
    {/* <DaisyNav></DaisyNav> */}
 </header>
  <main>
  <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
   <PricingOptins PricingPromise={PricingPromise}></PricingOptins>
  </Suspense>

    <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
      <MarksChart marksPromise={marksPromise}></MarksChart>
    </Suspense>
    <ResultCharts ></ResultCharts>
    </main>   
    
      
      
    </>
  )
}

export default App
