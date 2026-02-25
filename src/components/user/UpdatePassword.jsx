import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { AuthContextAPI } from '../../context/AuthContext';
import { updatePassword } from 'firebase/auth';
import { __AUTH } from '../../backend/FirebaseConfig';
import toast from 'react-hot-toast';
import Spinner from '../../helpers/Spinner';
import { FaEye, FaEyeSlash } from "react-icons/fa";

const UpdatePassword = () => {
  const [togglePassword, setTogglePassword] = useState(false);
  const [toggleUpdatePassword, setToggleUpdatePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [data, setData] = useState({
    password: "",
    updatePassword: ""
  });
  const { password, updatePassword: newPassword } = data;
  
  const navigate = useNavigate();
  const { setAuthUser } = useContext(AuthContextAPI);
  
  const handleChange = (e) => {
    const value = e.target.value;
    const key = e.target.name;
    setData({ ...data, [key]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const user = __AUTH.currentUser;

      if (!user) {
        toast.error("User is not logged in.");
        return;
      }

      if (password === newPassword) {
        toast.error("New password cannot be the same as the current password");
        return;
      }

    
      await updatePassword(user, newPassword);
      toast.success("Password updated successfully!");
      setAuthUser(user);
      navigate("/");
      
    } catch (error) {
      console.error("Error updating password:", error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
      <div className='w-[30%] bg-slate-700 p-4 rounded-lg'>
        <header>
          <h1 className='text-center text-3xl'>Update Password</h1>
        </header>
        <main>
          <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
            <div className='relative'>
              <label htmlFor="password" className='block text-md'>Enter your current Password: </label>
              <input 
                type={togglePassword ? "text" : "password"} 
                id='password' 
                placeholder='Enter current password' 
                className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' 
                onChange={handleChange} 
                name="password" 
                value={password} 
              />
              {togglePassword ? (
                <FaEye className='absolute top-9 right-3 cursor-pointer' onClick={() => setTogglePassword(!togglePassword)} />
              ) : (
                <FaEyeSlash className='absolute top-9 right-3 cursor-pointer' onClick={() => setTogglePassword(!togglePassword)} />
              )}
            </div>

            <div className='relative'>
              <label htmlFor="updatePassword" className='block text-md'>New Password: </label>
              <input 
                type={toggleUpdatePassword ? "text" : "password"} 
                id='updatePassword' 
                placeholder='Enter new password' 
                className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' 
                onChange={handleChange} 
                name="updatePassword" 
                value={newPassword} 
              />
              {toggleUpdatePassword ? (
                <FaEye className='absolute top-9 right-3 cursor-pointer' onClick={() => setToggleUpdatePassword(!toggleUpdatePassword)} />
              ) : (
                <FaEyeSlash className='absolute top-9 right-3 cursor-pointer' onClick={() => setToggleUpdatePassword(!toggleUpdatePassword)} />
              )}
            </div>
            
            <article>
              <button className='bg-blue-600 hover:bg-blue-800 cursor-pointer text-lg py-2 w-[100%] rounded-lg'>
                Submit
              </button>
            </article>
          </form>
        </main>
      </div>
      {isLoading && <Spinner />}
    </section>
  );
};

export default UpdatePassword;





