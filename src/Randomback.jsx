import React, { use, useState } from 'react'
import { FaFaceAngry, FaLinkedin, FaSquareTwitter } from 'react-icons/fa6'
import { Data } from './data'
export default function RandomBack() {
  const [bgcolor, setBgcolor] = useState("red")
  const [text, setText] = useState(Data[0])

  function getRandomcolor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  const Changebg=()=> {
    setBgcolor(getRandomcolor())
    const randomitem= Data[Math.floor(Math.random() * Data.length)]
    setText(randomitem)
  }
  return (
    <div className='container-fluid  mycontaneir   d-flex justify-content-center align-item-center' style={{ backgroundColor: bgcolor }} >
      <div className="row p-4 shadow-lg rounded ">
        <div>
          <p className='text-center fw-bold ' style={{color:bgcolor}}>"{text.quote}"</p>
        <p className="text-end mb-0" style={{color:bgcolor}}>- {text.author}</p>
        </div>
        <div className='d-flex justify-content-between align-items-center '>
          <div className='text-black w-25 h-50 justify-content-center border border-1 border-black align-items-center d-flex py-2' style={{ backgroundColor: bgcolor }}>
            <FaSquareTwitter className='fs-2' />
            <FaLinkedin className='fs-2 mx-2' />
          </div>
          <button onClick={Changebg} style={{ backgroundColor: bgcolor }} className='btn btn-danger border border-black h-50 text-white px-4 '>New quote</button>
        </div>
      </div>
    </div>
  )

}