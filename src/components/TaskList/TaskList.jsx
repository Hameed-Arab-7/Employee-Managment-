import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FaildTask from './FaildTask'

const TaskList = ({data}) => {
  return (
    <div id='TaskList' className='h-[53%] w-full py-3 flex-nowrap overflow-x-auto mt-10 flex gap-5 items-start justify-between'>
    
    
     {data.tasks.map((task,index)=>{
      if(task.active){
      return <AcceptTask key={index} data={task}/>
      }
      if(task.completed){
        return <CompleteTask key={index} data={task}/>
      }
      if(task.newTask){
        return <NewTask key={index} data={task}/>
      }
      if(task.failed){
        return <FaildTask key={index} data={task}/>
      }
     })}
    </div>
  )
}

export default TaskList
