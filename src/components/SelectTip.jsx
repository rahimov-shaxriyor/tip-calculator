import React, {useState} from 'react'

const SelectTip = ({ tip, setTip, buttons, setButtons, customTip, setCustomTip }) => {
  

  const handleClick = (id, value) => {
    setButtons(prev =>
      prev.map(b => b.id === id ? { ...b, isClicked: true } : { ...b, isClicked: false })
    )
    setTip(value)
    setCustomTip('')
  }

  const handleChange = (e) => {
    setTip(e.target.value === "" ? "" : +e.target.value)
    setCustomTip(e.target.value === "" ? "" : +e.target.value)
    setButtons(prev => prev.map(b => ({ ...b, isClicked: false })))
  }

   
  return (
    <div className='flex flex-col gap-[.375rem]'>
        <label>Select Tip %</label>
        <ul className='grid grid-cols-3 gap-[.9375rem]'>
            {buttons.map(b=>(
                <li key={b.id}>
                    <button onClick={()=>handleClick(b.id, b.value)} className={`py-[.375rem] w-full rounded-[.3125rem] text-[1.5rem] cursor-pointer hover:bg-primary-light hover:text-text-dark ${b.isClicked ? "bg-primary text-text-dark":"bg-text-dark text-white"}`}>{b.value}%</button>
                </li>
            ))}
            <input type="number" placeholder='Custom' value={customTip} onChange={handleChange} className="bg-input-bg text-text-dark text-[1.5rem] text-center focus:outline-2 focus:outline-primary rounded-[.3125rem]" />
        </ul>
        
    </div>
  )
}

export default SelectTip