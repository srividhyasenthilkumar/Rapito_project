import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Add } from './App.jsx'
import { Hello } from './App.jsx'
function Mul(){
  return(
    <>
       <h2>Its an multiplication modules</h2>
      
        <Add/>   
        <Hello />
    </>
  )
}
 function Cartoons(){
  const  var1="Jerry";
  const var2="Tom";
  return(
    <>
    <App var1={var1} var2={var2} />
   
    </>
  )
 }
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Mul />
  <Cartoons/>

  </StrictMode>
)
