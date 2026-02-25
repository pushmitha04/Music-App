import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminSidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-600 px-4 py-8 stricky-0'>
        <ul className='flex flex-col gap-2'>
            <li>
            <NavLink to="/admin"
            end
            className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg flex items-center gap-2 cursor-pointer  ${isActive && "bg-blue-600"}`
                    }}>
            
            <span>Dashboard</span></NavLink>
            </li>
            <li>
                <NavLink to="/admin/add-album" className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg flex items-center gap-2 cursor-pointer ${isActive && "bg-blue-600"}`
                    }}>
               
                <span>Add Album</span></NavLink>
            </li>
        </ul>
    </div>
  )
}

export default AdminSidebar