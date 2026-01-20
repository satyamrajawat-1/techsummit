import React from 'react'
import cardFrame from '../../assets/card-front.8131199a.svg'
function Test() {
  return (
   <>
   <div className=" absolute w-96 flex justify-center z-10" >
    <div className='absolute z-10'>
    <img src={cardFrame} alt="" />
    </div>

    <div className='absolute left-0 z-0'>
        <img src='https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg' alt="" />
    </div>
   </div>
   </>
  )
}

export default Test