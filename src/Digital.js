import React, { useState } from 'react'
import "./Digital.css"

const Digital = () => {
    const curr = new Date();
    const [time,setTime] = useState(curr)

    function update(){
        const up = new Date();
        setTime(up);
    }

    setTimeout(update,1000);


  const hrs = String(time.getHours()).padStart(2, "0");
  const mins = String(time.getMinutes()).padStart(2, "0");
  const secs = String(time.getSeconds()).padStart(2, "0");


  return (
    <div className="clock">
      <div className="circle">
        <h1 className="time">
          <span className="hours">{hrs}</span>:
          <span className="minutes">{mins}</span>:
          <span className="seconds">{secs}</span>
        </h1>
        <p className='text'>
            <span className='hr'>Hours</span>
            <span className='mn'>minutes</span>
            <span className='sec'>seconds</span>
        </p>
      </div>
    </div>
  )
}

export default Digital