import React, { useState } from 'react'

const InputBill = ({bill, setBill, billError, setbillError}) => {
  
  const handleChange = (e)=>{
    e.target.value == "0" ? setbillError(true) : setbillError(false)  
    setBill(e.target.value === "" ? "" : +e.target.value)
  }

  return (
    <div className='flex flex-col gap-[.375rem]'>
        <div className='flex justify-between'>
            <label>Bill</label>
            {billError && <span className='text-red'>Can't be zero</span>}
        </div>
        <input type="number" placeholder='0' value={bill} onChange={handleChange} className={`bg-input-bg text-text-dark py-[.375rem] px-[1.0625rem] text-[1.5rem] text-right rounded-[.3125rem] bg-[url('./assets/dollar.svg')] bg-no-repeat bg-[center_left] ${billError ? "focus:outline-2 focus:outline-red": "focus:outline-2 focus:outline-primary"}`} />
    </div>
  )

}

export default InputBill