import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider';



const CreateTask = () => {
  
  const [userData,setuUerData]=useContext(AuthContext)
    const [Tasktittle, setTasktittle] = useState('');
    const [Date, setDate] = useState('');
    const [Assign, setAssign] = useState('');
    const [Catgory, setCatgory] = useState('');
    const [Description, setDescription] = useState('')

    const [TaskA, setTaskA] = useState({});

    
    const Submithandlre=(e)=>{
       e.preventDefault();
       setTaskA({Tasktittle,Date,Catgory,Description ,active:false,newTask:true,completed:false,failed:false});

       const data=userData;
      //  console.log(data)
       data.forEach((elem)=>{
        if(Assign==elem.firstName){
          elem.tasks.push(TaskA);
          elem.taskNumbers.newTask=elem.taskNumbers.newTask+1;
        }
       })
       setuUerData(data);
       console.log(data)
       setTasktittle('')
       setDate('')
       setAssign('')
      setCatgory('')
      setDescription('')
    }
  return (
   <div className=' rounded bg-[#1c1c1c] p-5 mt-7'>
        <form onSubmit={(e)=>{
            Submithandlre(e)
        }} className='flex flex-wrap items-start justify-between w-full'> 
            <div className='w-1/2'>
                <div>
                  <h3 className='text-sm mb-0.5 text-gray-300'>Task Tittle</h3>
                  <input
                  value={Tasktittle}
                  onChange={(e)=>{
                   setTasktittle(e.target.value);
                  }}
                  type="text" placeholder='Enter your Task' className='w-4/5 bg-transparent border py-1 px-2 text-sm rounded outline-none border-gray-400 mb-4'/>
                </div>
                <div>
                    <h3 className='text-sm mb-0.5 text-gray-300'>Date</h3>
                    <input 
                    value={Date}
                    onChange={(e)=>{
                   setDate(e.target.value);
                  }}
                  type="date" className='w-4/5 bg-transparent border py-1 px-2 text-sm rounded outline-none border-gray-400 mb-4' />
                </div>
                <div>
                    <h3 className='text-sm mb-0.5 text-gray-300'>Assign to</h3>
                    <input 
                    value={Assign}
                    onChange={(e)=>{
                  setAssign(e.target.value);
                  }}
                    type="text" placeholder='Assing To' className='w-4/5 bg-transparent border py-1 px-2 text-sm rounded outline-none border-gray-400 mb-4'/>
                </div>
                <div>
                    <h3 className='text-sm mb-0.5 text-gray-300'>Category</h3>
                    <input
                    value={Catgory}
                    onChange={(e)=>{
                   setCatgory(e.target.value);
                  }}
                    type="text" placeholder='Catogory' className='w-4/5 bg-transparent border py-1 px-2 text-sm rounded outline-none border-gray-400 mb-4'/>
                </div>
            </div>
            <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm mb-1 text-gray-300'>Description</h3>
                    <textarea name=""
                    value={Description}

                    onChange={(e)=>{
                   setDescription(e.target.value);
                  }}
                    id="" className='w-full h-44 bg-transparent border py-2 px-4 text-sm rounded outline-none border-gray-400 mb-4'></textarea>
                <button className='w-full rounded bg-emerald-500 py-2 px-4 text-sm font-semibold'>Create Task</button>
            </div>
        </form>

      </div>
  )
}

export default CreateTask
