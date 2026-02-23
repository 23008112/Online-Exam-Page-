import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Hello from './Hello.jsx'
//import Noprops from './Noprops.jsx'
import Student from './Student.jsx'
// const student = {
//   name : "sanjana",
//   roll : 212223240148,
//   mark : 95
// }
const student = {
  name : "sanjana",
  roll : 212223240148,
  mark : 95
}

const calculateGrade = (mark) => {
  if(mark >= 90){
    return 'A';}
    if(mark >= 80){
      return 'B';
    }
    if(mark >= 70){
      return 'C';
    }
    if(mark >= 60){
      return 'D';}
    }

function App() {
  return (
   
  <div>
    <h1>Hello</h1>
    <Student name={student.name} roll={student.roll} mark={student.mark} calculateGrade = {calculateGrade} />
  </div>
     
  )
}

export default App;
