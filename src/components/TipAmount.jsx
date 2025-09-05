import React from 'react'

const TipAmount = ({bill, tip, people}) => {
  const person = people > 0 ? (bill * (tip / 100)) / people : 0;
  return (
    <div className='flex items-center justify-between mb-[1.5625rem]'>
        <div>
            <p className='text-white'>Tip Amount</p>
            <p className='text-sm-text text-[.8125rem]'>/ person</p>
        </div>
        <p className='text-[3rem] text-primary'>${person.toFixed(2)}</p>
    </div>
  )
}

export default TipAmount