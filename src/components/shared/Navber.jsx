import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvater from '@/assets/user.png'
import NavLink from './NavLink';

const Navber = () => {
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
            <div className='flex items-center gap-2'>
                <Image src={userAvater} alt='user' width={60} height={60}>
                </Image>

                <button className='btn bg-purple-500 text-white'>
                    <Link href={'/login'}>
                        Login
                    </Link>
                </button>


            </div>
        </div>
    );
};

export default Navber;