import React from 'react'

const NewTask = ({data}) => {
  console.log('the data of the ',data)
  return (
    <div className='h-full w-1/4 rounded-xl bg-green-400 shrink-0 p-5'>
         <div className='flex justify-between items-center'>
           <h2 className='font-semibold text-sm px-3 py-1 rounded bg-red-700'>
           {data.Catgory}
           </h2>
           <h3 className='font-medium text-sm '>{data.Date}</h3>
         </div>
         <h1 className='font-medium text-2xl mt-5'>{data.Tasktittle}</h1>
         <p className='text-sm leading-tight mt-3'>{data.Description}</p>

         <div className='flex justify-center items-center mt-5'>
            <button className="w-full bg-gray-800 rounded  px-4 py-2 "> Accept Task</button>
         </div>
         </div>
  )
}

export default NewTask
