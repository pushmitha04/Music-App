import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Spinner from '../helpers/Spinner'
import toast from 'react-hot-toast'
import { sendPasswordResetEmail } from 'firebase/auth'
import { __AUTH } from '../backend/FirebaseConfig'

const ForgetPassword = () => {
    let[email,setEmail]=useState("")
    let [isLoading,setIsLoading]=useState(false)
    let navigate=useNavigate()

    const handleChange=(e)=>{
        setEmail(e.target.value)
    }
    const handleSubmit=async (e)=>{
        e.preventDefault()
        try {
            await sendPasswordResetEmail(__AUTH,email)
            toast.success("Reset link send to mail")
            navigate("/auth/login")
        } catch (error) {
            toast.success(error.message)
            
        }
    }
  return (
    <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
                <div className=' w-[30%] bg-slate-700 p-4 rounded-lg'>
                    <header>
                        <h1 className='text-center text-3xl'>Reset Password</h1>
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
                       
                       
                       <div>
                        <button className='bg-blue-600 py-2 w-[100%] rounded-lg font-semibold mt-2 '>Reset Password</button>
                       </div>
                       <div className='mt-2 text-center'>
                            
                            <NavLink to="/auth/login" className=" w-[100%] bg-red-600 block py-2 rounded-lg font-semibold hover:bg-red-700">Cancel</NavLink>
                        </div>
                                     
                    </form>
                    </main>
                </div>
                {isLoading && <Spinner/>}
            </section>
  )
}

export default ForgetPassword