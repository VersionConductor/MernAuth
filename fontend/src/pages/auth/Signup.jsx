import { useAuthStatus } from '@/hook/AuthStatusContext';
import { useCheckLogin } from '@/utils/CheckLogin';
import useUserAuth from '@/utils/UserAuth';
import React, { useId, useState } from 'react'

export default function Signup() {
  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const {isLogdin} = useCheckLogin();
  const {handleAuthStatus} = useAuthStatus();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState(null);
  const [success, setSuccess] = useState(null);
  const {setIsLogdin} = useCheckLogin();

  const {handleChange, auth} = useUserAuth({
    username: "",
    email: "",
    password: ""
  });

  const onSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
        const response = await fetch("http://localhost:3000/api/v1/auth/user/signup", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(auth)
        });

        if (!response.ok) {
            const errors = await response.json();
            setErrors(errors.errors)
            return;
        }

        const result = await response.json();
        if (result.success) {
          localStorage.setItem("token", result.data.token);
          setIsLogdin(true);
          setSuccess(result.message);
        }

    } catch (error) {
        console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  
  if (isLoading) return <p>Loading...</p>

  return (
    <div className={`w-[500px] mx-auto bg-white shadow-2xl px-6 py-8 rounded-2xl ${isLogdin ? "hidden" : "block"}`}>
      <h2 className="font-medium text-3xl text-center mb-4">Signup Account</h2>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label 
            htmlFor={nameId}
            className="text-base font-medium"
          >
            Enter your Username: 
          </label>
          <input
            type="text"
            id={nameId}
            className="w-full px-4 py-2 rounded-md border border-purple-800 focus:outline-1 focus:outline-purple-700"
            name="username"
            onChange={handleChange}
            value={auth.username}
            placeholder="Enter your name"
          />
          <span className="text-red-500 text-sm font-normal">{ errors && errors.username }</span>
        </div>

        <div className="mb-3">
          <label 
            htmlFor={emailId}
            className="text-base font-medium"
          >
            Enter your Email: 
          </label>
          <input
            type="text"
            id={emailId}
            className="w-full px-4 py-2 rounded-md border border-purple-800 focus:outline-1 focus:outline-purple-700"
            name="email"
            onChange={handleChange}
            value={auth.email}
            placeholder="Enter your email"
          />
          <span className="text-red-500 text-sm font-normal">{ errors && errors.email }</span>
        </div>

        <div className="mb-3">
          <label 
            htmlFor={passwordId}
            className="text-base font-medium"
          >
            Enter your Password: 
          </label>
          <input
            type="text"
            id={passwordId}
            className="w-full px-4 py-2 rounded-md border border-purple-800 focus:outline-1 focus:outline-purple-700"
            name="password"
            onChange={handleChange}
            value={auth.password}
            placeholder="Enter your password"
          />
          <span className="text-red-500 text-sm font-normal">{ errors && errors.password }</span>
        </div>

        <div className="mt-8 flex justify-between">
          <button className="px-4 py-1 bg-amber-500 rounded-sm text-white text-md font-stretch-50%">Signup</button>
          <a href="./Login.jsx" className="text-gray-500 hover:underline text-base" onClick={handleAuthStatus}>login?</a>
        </div>
        <span className="text-md font-normal text-green-500">{ success ?? success }</span>
      </form>
    </div>
  )
}
