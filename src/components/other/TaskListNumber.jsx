import React from 'react'

const TaskListNumber = ({data}) => {
  console.log(data)
  return (
    <div className='flex justify-between mt-10 gap-5'>
      <div className=' bg-red-400 w-[45%] rounded-xl px-9 py-6 '>
        <h1 className='font-semibold text-3xl '>
           {data.taskNumbers.active}
        </h1>
        <h3 className='font-medium text-xl'>Active Tasks</h3>
      </div>
      <div className=' bg-yellow-400 w-[45%] rounded-xl px-9 py-6 '>
        <h1 className='font-semibold text-3xl '>
            {data.taskNumbers.newTask}
        </h1>
        <h3 className='font-medium text-xl'>New Tasks</h3>
      </div>
      <div className=' bg-blue-400 w-[45%] rounded-xl px-9 py-6 '>
        <h1 className='font-semibold text-3xl '>
            {data.taskNumbers.completed}
        </h1>
        <h3 className='font-medium text-xl'>Completed Tasks</h3>
      </div>
      <div className=' bg-orange-400 w-[45%] rounded-xl px-9 py-6 '>
        <h1 className='font-semibold text-3xl '>
            {data.taskNumbers.failed}
        </h1>
        <h3 className='font-medium text-xl'>Failed Tasks</h3>
      </div>
    </div>
  )
}

export default TaskListNumber
