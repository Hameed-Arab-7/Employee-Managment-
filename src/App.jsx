import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/DashBoard/EmployeeDashboard'
import AdminDashboard from './components/DashBoard/AdminDashboard'
import { getLocalStorage, SetLocalStorage } from './util/LocalStorage'
import { AuthContext } from './context/AuthProvider'



const App = () => {

  const [user, setUser] = useState(null);
  const [UserLoginData, setUserLoginData] = useState(null)
  const [userData,setUserData]=useContext(AuthContext);
  
  useEffect(()=>{
    const LogIn= localStorage.getItem('LogIn');
    if (LogIn) {
      const userdata=JSON.parse(LogIn)
      setUser(userdata.role)
      setUserLoginData(userdata.data)
    }
    
  },[])

  function handler(email,password){
    if (email=='admin@me.com' && password==123){
      setUser('admin')
      localStorage.setItem('LogIn',JSON.stringify({role:'admin'}))
    }else if(userData){
      const Conditio=userData.find((e)=>email==e.email && e.password==password);
      if (Conditio) {
         setUser('employee')
         setUserLoginData(Conditio)
      localStorage.setItem( 'LogIn',JSON.stringify({role:'employee'}))
      }
     
    }else{
      alert('Invalid code or password')
    }
  }

  return (
   <>
   {!user ? <Login handler={handler}/>  : ''}
   {user == 'admin' ? <AdminDashboard changeUser={setUser}/> : (user=='employee'? <EmployeeDashboard changeUser={setUser} data={UserLoginData}/>:null)}

   
   </>
  )
}

export default App
