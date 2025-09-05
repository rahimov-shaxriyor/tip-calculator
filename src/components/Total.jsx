import React from 'react'

const Total = ({bill, tip, people}) => {
  const total = people > 0 ? (bill + (bill * tip / 100)) / people : 0;
  return (
    <div className='flex items-center justify-between mb-[6.5rem]'>
        <div>
            <p className='text-white'>Total</p>
            <p className='text-sm-text text-[.8125rem]'>/ person</p>
        </div>
        <p className='text-[3rem] text-primary'>${total.toFixed(2)}</p>
    </div>
  )
}

export default Total