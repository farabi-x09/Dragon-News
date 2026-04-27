'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {
const [isShowPassword, setIsShowPassword] =  useState(false);

    const { register,
        handleSubmit, formState: { errors }, } = useForm()


    const handleRegisterFunc = async (data) => {
        console.log(data, 'data');
        const { email, name, photo, password } = data;
        console.log(name, photo);


        const { data:res, error } = await authClient.signUp.email({
            name: name, // required
            email: email, // required
            password: password, // required
            image: photo,
            callbackURL: "/",
        });
        console.log(res, error);
        if(error){
            alert(error.message)
        }
        if(res){
            alert("Sign Up Successful")
        }
    }
    // const handleLoginFunc = (e) => {
    //     e.preventDefault();
    //     const email = e.target.email.value;
    //     const password = e.target.password.value;
    //     console.log(email,password);
    // }



    // console.log(errors,'errorsss');

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-4 rounded-xl bg-white'>
                <h2 className='font-bold text-3xl text-center'>Register your account</h2>
                <form className='space-y-4' onSubmit={handleSubmit(handleRegisterFunc)}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="text"
                            // name='email'
                            className="input" placeholder="Type here name"
                            {...register("name", { required: true })}
                        />
                        {errors.name && <span className='text-red-500'>Name is required</span>}
                    </fieldset>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Photo URL</legend>
                        <input type="text"
                            // name='email'
                            className="input" placeholder="Type your Photo URL"
                            {...register("photo", { required: true })}
                        />
                        {errors.photo && <span className='text-red-500'>Photo URL is required</span>}
                    </fieldset>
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
                         <span className='absolute cursor-pointer  right-8 top-4' onClick={()=> setIsShowPassword(!isShowPassword)}>
                        { isShowPassword?  <FaEye></FaEye> :  <FaEyeSlash></FaEyeSlash>}
                        </span>
                        {errors.password && <span className='text-red-500'>{errors.password.message}</span>}
                    </fieldset>
                    <button className='btn w-full bg-slate-800 text-white mb-5'>Register</button>
                </form>

            </div>
        </div>
    );
};

export default RegisterPage;