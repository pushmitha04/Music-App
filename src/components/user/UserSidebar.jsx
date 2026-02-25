import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { ImProfile } from "react-icons/im";
import { AiFillPicture } from "react-icons/ai";
import { TbLockPassword } from "react-icons/tb";
import { MdDelete } from "react-icons/md";

const UserSidebar = () => {
  return (
    <div className='h-[100%] w-[20%] bg-slate-600 px-4 py-8 shrink-0'>
        <ul>
            <li>
            <NavLink to="/user-profile"
            end
            className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg flex items-center gap-2 cursor-pointer  ${isActive && "bg-blue-600"}`
                    }}>
            <span><MdAccountBox /></span>
            <span>My Account</span></NavLink>
            </li>
            <li>
                <NavLink to="/user-profile/update-picture" className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg flex items-center gap-2 cursor-pointer ${isActive && "bg-blue-600"}`
                    }}>
                <span><AiFillPicture /></span>
                <span>Update Picture</span></NavLink>
            </li>
            <li>
                <NavLink to="/user-profile/update-profile" className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg cursor-pointer flex items-center gap-2 ${isActive && "bg-blue-600"}`
                    }}>
                <span><ImProfile /></span>
                <span>Update Profile</span></NavLink>
            </li>
            <li>
                <NavLink to="/user-profile/update-password" className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-blue-800 px-4 rounded-lg text-lg cursor-pointer flex items-center gap-2 ${isActive && "bg-blue-600"}`
                    }}>
                <span><TbLockPassword /></span>
                <span>Update Password</span></NavLink>
            </li>
            <li>
                <NavLink to="/user-profile/delete-user" className={(obj)=>{
                    let {isActive}=obj
                    return `w-[100%] py-2 hover:bg-red-800 px-4 rounded-lg text-lg cursor-pointer flex items-center gap-2 ${isActive && "bg-red-600"}`
                    }}>
                <span><MdDelete /></span>
                <span>Delete User</span></NavLink>
            </li>
        </ul>

    </div>
  )
}

export default UserSidebar