import React from 'react'
import { useSelector, useDispatch } from 'react-redux'


const Navbar = () => {
  const count = useSelector((state) => state.counter.value)


  return (
    <div>
      Hi I am a Navbar and counter is {count}
    </div>
  )
}

export default Navbar
