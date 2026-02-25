import { sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';
import { __AUTH } from '../backend/FirebaseConfig';
import Spinner from '../helpers/Spinner';
import { AuthContextAPI } from '../context/AuthContext';


const Login = () => {
   let [togglePassword,setTogglePassword]=useState(false);

   let [isLoading,setIsLoading]=useState(false)


  let[data,setData]=useState({
    email:"",
    password:""
  })
  let{email,password}=data;
  let navigate=useNavigate()
  let {setAuthUser}=useContext(AuthContextAPI)

  let handleChange=(e)=>{
    let value=e.target.value
    let key=e.target.name
    setData({...data,[key]:value})
  }



  const handleSubmit= async(e)=>{
    e.preventDefault()
    try {
      setIsLoading(true)
      let obj=await signInWithEmailAndPassword(__AUTH,email,password)
      // console.log(obj)
      let {user}=obj
      console.log(user);
      if(user.emailVerified == true){
        toast.success("Login Successfull")
        setAuthUser(user)
        navigate("/")
      }else{
        toast.error("Verify your Email")
        sendEmailVerification(user)
      }
    } catch (error) {
      toast.error(error.message)
      
    }finally{
      setIsLoading(false)
    }
  }
  return (
     <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
            <div className=' w-[30%] bg-slate-700 p-4 rounded-lg'>
                <header>
                    <h1 className='text-center text-3xl'>Login</h1>
                </header>
                <main >
                <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
                  
                   <div>
                   <label htmlFor="email" className='block text-md'>Email : </label>
                   <input type="email" id='email' placeholder='Enter email' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2'
                   onChange={handleChange}
                   name="email"
                   value={email} />
                   </div>
                   <div className='relative'>
                   <label htmlFor="password" className='block text-md'>Password : </label>
                   <input type={togglePassword? "text":"password"} id='password' placeholder='Enter password' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' 
                   onChange={handleChange}
                   name="password"
                   value={password} />
                   {togglePassword ?(<FaEye className='absolute top-9 right-3 cursor-pointer' 
                   onClick={()=>setTogglePassword(!togglePassword)}/>):(
                    <FaEyeSlash  className='absolute top-9 right-3 cursor-pointer' 
                    onClick={()=>setTogglePassword(!togglePassword)}
                    />
                   )}
                   </div>
                   
                   <div>
                    <button className='bg-blue-600 py-2 w-[100%] rounded-lg font-semibold mt-2 '>LogIn</button>
                   </div>
                   <div className='mt-2 text-center'>
                    <span>Dont have an account?</span>
                    <NavLink to="/auth/register" className="text-red-400">Login</NavLink>
                   </div>
                   <div className='mt-1 text-center'>
                    <NavLink to="/auth/forget-password" className="">Forget Password?</NavLink>
                   </div>
                </form>
                </main>
            </div>
            {isLoading && <Spinner/>}
        </section>
  )
}

export default Login