import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottlesPromise = fetch('./bottles.json').then(res => res.json())

function App() {

  return (
    <>
      <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
