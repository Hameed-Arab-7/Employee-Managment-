import React from 'react'

const Header = (props) => {

  const Logout=()=>{
    localStorage.setItem('LogIn','');
   props.changeUser('');
    // window.location.reload();
  }
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium '>Hello <br /><span className='font-semibold text-3xl'>Hameed Arab 👋</span></h1>
      <button onClick={Logout} className='bg-red-700 px-6 py-2 rounded-sm font-semibold text-lg'>LogOut</button>
    </div>
  )
}

export default Header
