import React, {useState} from 'react'

const InputPeople = ({people, setPeople, peopleError, setPeopleError}) => {
  
  const handleChange = (e)=>{
    e.target.value == "0" ? setPeopleError(true) : setPeopleError(false)
    setPeople(e.target.value === "" ? "" : +e.target.value)
  }

  return (
    <div className='flex flex-col gap-[.375rem]'>
        <div className='flex justify-between'>
            <label>Number of People</label>
            {peopleError && <span className='text-red'>Can't be zero</span>}
        </div>
        <input type="number" placeholder='0' value={people} onChange={handleChange} className="bg-input-bg text-text-dark text-[1.5rem] py-[.375rem] px-[1.0625rem] text-right focus:outline-2 focus:outline-primary rounded-[.3125rem] bg-[url('./assets/avatar.svg')] bg-no-repeat bg-[center_left]" />
    </div>
  )
}

export default InputPeople