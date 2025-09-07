import React, {useState} from 'react'
import InputBill from './InputBill'
import SelectTip from './SelectTip'
import InputPeople from './InputPeople'
import TipAmount from './TipAmount'
import Total from './Total'
import Reset from './Reset'

const Card = () => {

  const [bill, setBill] = useState('');
  const [tip, setTip] = useState('');
  const [people, setPeople] = useState('');

  const [buttons, setButtons] = useState([
    { id: 1, value: 5, isClicked: false },
    { id: 2, value: 10, isClicked: false },
    { id: 3, value: 15, isClicked: false },
    { id: 4, value: 25, isClicked: false },
    { id: 5, value: 50, isClicked: false }
  ])

  const [customTip, setCustomTip] = useState('');

  const [billError, setbillError] = useState(false)
  const [peopleError, setPeopleError] = useState(false)

  return (
    <div className='w-full max-w-[57.5rem] bg-white flex justify-between items-center gap-[2rem] py-[2rem] pl-[3rem] pr-[2rem] rounded-[1.5625rem] max-sm:flex-col max-sm:rounded-b-none'>
        <div className='flex w-full max-w-[23.6875rem] flex-col gap-[2.5rem]'>
            <InputBill bill={bill} setBill={setBill} billError={billError} setbillError={setbillError}></InputBill>
            <SelectTip tip={tip} setTip={setTip} buttons={buttons} setButtons={setButtons} customTip={customTip} setCustomTip={setCustomTip}></SelectTip>
            <InputPeople people={people} setPeople={setPeople} peopleError={peopleError} setPeopleError={setPeopleError}></InputPeople>
        </div>
        <div className='w-full max-w-[25.8125rem] rounded-[.9375rem] bg-text-dark px-[2.5rem] pt-[3.5rem] pb-[2.5rem]'>
            <TipAmount bill={bill} tip={tip} people={people}></TipAmount>
            <Total bill={bill} tip={tip} people={people}></Total>
            <Reset setBill={setBill} setTip={setTip} setPeople={setPeople} setButtons={setButtons} setCustomTip={setCustomTip} setbillError={setbillError} setPeopleError={setPeopleError}></Reset>
        </div>
    </div>
  )
}

export default Card