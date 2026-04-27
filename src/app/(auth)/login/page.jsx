'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {
    const [isShowPassword, setIsShowPassword] =  useState(false);

    const { register,
        handleSubmit, formState: { errors }, } = useForm()


    const handleLoginFunc = async (data) => {
        console.log(data, 'data');


        const { data: res, error } = await authClient.signIn.email({
            email: data.email, // required
            password: data.password, // required
            rememberMe: true,
            callbackURL: "/",
        });
        console.log(res,error);

        if(error){
            alert(error.message)
        }
        if(res){
            alert("Sign In Successful")
        }
    }
    // const handleLoginFunc = (e) => {
    //     e.preventDefault();
    //     const email = e.target.email.value;
    //     const password = e.target.password.value;
    //     console.log(email,password);
    // }



    console.log(errors, 'errorsss');

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-4 rounded-xl bg-white'>
                <h2 className='font-bold text-3xl text-center'>Login your account</h2>
                <form className='space-y-4' onSubmit={handleSubmit(handleLoginFunc)}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email </legend>
                        <input type="email"
                            // name='email'
                            className="input" placeholder="Type here Email"
                            {...register("email", { required: true })}
                        />
                        {errors.email && <span className='text-red-500'>Email is required</span>}
                    </fieldset>
                    <fieldset className="fieldset relative">
                        <legend className="fieldset-legend">Password </legend>
                        <input type={isShowPassword ? "text": "password"}
                            // name='password'
                            className="input" placeholder="Type here password"
                            {...register("password", { required: "password is requited" })}
                        />
                        <span className='absolute cursor-pointer  right-4 top-4' onClick={()=> setIsShowPassword(!isShowPassword)}>
                        { isShowPassword?  <FaEye></FaEye> :  <FaEyeSlash></FaEyeSlash>}
                        </span>
                        {errors.password && <span className='text-red-500'>{errors.password.message}</span>}
                    </fieldset>
                    <button className='btn w-full bg-slate-800 text-white mb-5'>Login</button>
                </form>
                <p>Dont have an account? <Link className='text-blue-500' href={'/register'}>Register Now</Link> </p>
            </div>
        </div>
    );
};

export default LoginPage;