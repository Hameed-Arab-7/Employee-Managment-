import React from 'react'

const AcceptTask = ({data}) => {
  console.log(data)
  return (
    <div className='h-full w-1/4 rounded-xl bg-red-400 shrink-0 p-5'>
         <div className='flex justify-between items-center'>
           <h2 className='font-semibold text-sm px-3 py-1 rounded bg-red-700'>
             {data.category}
           </h2>
           <h3 className='font-medium text-sm '>{data.taskDate}</h3>
         </div>
         <h1 className='font-medium text-2xl mt-5'>{data.taskTitle}</h1>
         <p className='text-sm leading-tight mt-3'>{data.taskDescription}</p>

         <div className="mt-3 flex gap-5 items-center justify-center">
            <button className='px-4 py-2 rounded bg-emerald-600'>Complete</button>
            <button className='px-4 py-2 rounded bg-red-800'>Failed</button>
         </div>
         </div>
  )
}

export default AcceptTask
