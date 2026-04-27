'use client'
import Image from 'next/image';
import Link from 'next/link';
import React, { use, useEffect, useState } from 'react';
import userAvatar from '@/assets/user.png'
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const Navber = () => {


    const { data: session ,isPending } = authClient.useSession()
    // console.log(session);
    const user = session?.user;
    // console.log(user);


    return (
        <div className='flex justify-between container mx-auto gap-2 mt-6'>
            <div>

            </div>
            <ul className='flex justify-between items-center text-gray-500 gap-3'>
                <li>
                    <NavLink href={'/'}>Home</NavLink></li>
                <li>
                    <NavLink href={'/about-us'}>About Us</NavLink>
                </li>
                <li>
                    <NavLink href={'/career'} className="text-yellow-500">Career</NavLink>
                </li>
            </ul>
            {isPending ? <span className="loading loading-dots loading-xl"></span> : user ?
                <div className='flex items-center gap-2'>
                    <h2>Hello,  <span className='text-xl font-semibold mr-2'> {user?.name}</span></h2>
                    <Image className='rounded-full'
                        src={(user?.image && user.image.includes('/')) ? user.image : userAvatar}
                        alt='user' width={60} height={60}
                    // onError={() => setImgSrc(userAvater)}
                    >
                    </Image>
                    <button className='btn bg-purple-500 text-white' onClick={ async() =>{await authClient.signOut()}}>Logout</button>
                </div>
                :
                <button className='btn bg-purple-500 text-white'>
                    <Link href={'/login'}>
                        Login
                    </Link>
                </button>}
        </div>
    );
};

export default Navber;