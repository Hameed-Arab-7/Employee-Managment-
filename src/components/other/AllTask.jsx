import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

  const [userData,setUserData]=useContext(AuthContext);
 
  return (
    <div className='w-full rounded bg-[#1c1c1c] p-5 mt-5'>
      <div className='flex mb-2 justify-between px-4 py-2 rounded bg-amber-500'>
        <h1 className='w-1/5'>UserName</h1>
        <h2 className='w-1/5'>NewTask</h2>
        <h3 className='w-1/5'>ActivTask</h3>
        <h3 className='w-1/5'>Complete</h3>
        <h3 className='w-1/5'>Failed</h3>
      </div>

      {userData.map((elem,idx)=>{
       return  <div key={idx} className='flex mb-2 justify-between px-4 py-2 rounded border-2 border-emerald-600'>
        <h1 className='w-1/5 font-medium'>{elem.firstName}</h1>
        <h2 className='w-1/5 font-medium'>{elem.taskNumbers.newTask}</h2>
        <h3 className='w-1/5 font-medium'>{elem.taskNumbers.active}</h3>
        <h3 className='w-1/5 font-medium'>{elem.taskNumbers.completed}</h3>
        <h3 className='w-1/5 font-medium'>{elem.taskNumbers.failed}</h3>
      </div>
      })}
    </div>
  )
}
 
export default AllTask
