import React from 'react'
import Image from 'next/image'

function Intro() {
  return (
    <div>
      <div className='h-15 bg-black'></div>
      <Image
             src="/gymbro.jpg"
             alt="gym bro"
             fill
             className="object-cover -z-10"
           />
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0
        }}
      />
    </div>
  )
}

export default Intro
