import React, { useState } from 'react'

const Login = ({handler}) => {

const [email, setEmail] = useState('');
const [password, setPassword] = useState('')

    const SubmitHandler=(e)=>{
    e.preventDefault();
    handler(email,password)
    setEmail('')
    setPassword('')
    }
  return (
    <div className='flex justify-center items-center h-screen w-screen text-white'>
      <div className='flex justify-center items-center p-20 border-2 border-emerald-400 rounded-xl'>
         <form action="" 
         onSubmit={(e)=>{
            SubmitHandler(e)
         }}
         className='flex flex-col justify-center items-center '>
            <input type="email" placeholder='Enter your email' required
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
            value={email}
            className='border-2 border-emerald-400 rounded-full bg-transparent py-2 px-6 text-xl  outline-none placeholder:text-gray-400' />
            <input type="password" placeholder='Enter password' required  
            onChange={(e)=>{
                setPassword(e.target.value)
            }}
            value={password}
            className='border-2 border-emerald-400 rounded-full bg-transparent py-2 px-6 text-xl outline-none placeholder:text-gray-400 mt-5'/>
            <div className='flex justify-between items-center w-full mt-4 text-sm px-3'>
                <span className=' hover:text-blue-500 underline cursor-pointer'><a href="">forgot password</a></span>
            </div>
            <button className=' bg-emerald-500 rounded-full py-2 px-8 outline-none  mt-7 hover:bg-emerald-700 font-semibold text-lg'>Login</button>
         </form>
      </div>
    </div>
  )
}

export default Login
