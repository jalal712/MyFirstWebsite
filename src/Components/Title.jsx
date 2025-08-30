import React from 'react'

const Title = ({program , option}) => {
  return (
    <div>
     <h1 className="text-4xl font-bold text-center mt-10 mb-10 text-green-500 cursor-pointer" > {program}</h1>
     <h2 className="text-2xl font-semi-bold text-center mt-10 mb-10 text-green-500 cursor-pointer"> {option}</h2>
    </div>
  )
}

export default Title

  