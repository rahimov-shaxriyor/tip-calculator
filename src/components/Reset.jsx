import React from 'react'

const Reset = ({setBill, setTip, setPeople, setCustomTip, setButtons, setbillError, setPeopleError}) => {
  const reset = () => {
    setBill('')
    setTip('')
    setPeople('')
    setCustomTip('')
    setbillError(false)
    setPeopleError(false)
    setButtons(prev => prev.map(b => ({ ...b, isClicked: false })))
  }
  return (
    <button onClick={reset} className='bg-primary text-text-dark w-full max-w-[20.8125rem] text-[1.25rem] py-[.5625rem] rounded-[.3125rem] cursor-pointer hover:bg-primary-light'>RESET</button>
  )
}

export default Reset