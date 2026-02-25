import { deleteUser } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { AuthContextAPI } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { __DB } from '../../backend/FirebaseConfig'
import { doc } from 'firebase/firestore'

const DeleteUser = () => {
    let [text,setText]=useState("")
    let {authUser}=useContext(AuthContextAPI)
    let navigate = useNavigate()

    let handleChange=(e)=>{
        setText(e.target.value)
    }

    let handleSubmit=async (e)=>{
        e.preventDefault
        try {
            if(text.toLowerCase().trim() === "delete account"){
                let user_collection=doc(__DB,"user_profile",authUser?.uid)
                await deleteUser(authUser)
                await deleteDoc(user_collection)
                toast.success("Account deleted")
                navigate("/auth/register")
            }else{
                toast.error("Invalid input")
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
  return (
    <section className='h-[100%] w-[100%] flex items-center justify-center'>
        <article className='min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4'>
            <h2 className='text-center text-2xl'>Delete Account</h2>
            <form className='mt-4 flex flex-col gap-4' onSubmit={handleSubmit}>
                <div>
                    <h3>Are you sure you want to delete the account?</h3>
                    <h3>If yes,Enter delete account</h3>
                    <input type="text " placeholder='Delete Account' className='outline-none w-full bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange}/>
                </div>
                <button className='py-2 w-full bg-red-500 cursor-pointer rounded-lg hover:bg-red-700'>Delete Account</button>
            </form>
        </article>
    </section>
  )
}

export default DeleteUser