import { getNewsDetailsById } from '@/lib/data';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CiBookmark, CiShare2,  } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';
import { BsArrowReturnRight } from 'react-icons/bs';


export const generateMetadata = async ({params}) => {
    const {id} = await params;
    console.log(id,'params id');
        const news  = await getNewsDetailsById(id);
    return {
        title: news.title,
        description: news.details
    }

}

const NewDetailsPage = async ({params}) => {
    const {id} = await params;
    console.log(id,'paramsxx');
    const news  = await getNewsDetailsById(id);
    console.log(news,'news');
    return (
        <div className='max-w-4xl mx-auto my-8 card'>
             <div className="card bg-base-100  shadow-sm">
                       <div className="card-body">
                           {/* author info */}
                           <div className='flex justify-between items-center bg-slate-200 p-4'>
                               <div className='flex gap-1 items-center'>
                                   <Image src={news.author?.img} alt='name' height={40} width={40} className='rounded-full'></Image>
                                   <div>
                                       <h2 className='font-semibold'>{news.author?.name}</h2>
                                       <p className='text-xs '>{news.author?.published_date}</p>
                                   </div>
                               </div>
                               <div  className='flex justify-between items-center' >
                                   <CiShare2 className='text-xl'></CiShare2>
                                   <CiBookmark  className='text-xl'></CiBookmark>
                               </div>
                           </div>
                           <h2 className="card-title">{news.title}</h2>
                          
                              <figure>
                           <Image src={news.image_url} alt={news.title} width={300} height={300} className='w-full'></Image>
                       </figure>
                       <p className=''>{news.details}</p>
                       <div className='flex justify-between'>
                           <div className='flex items-center gap-2 '>
                               <h2 className='flex items-center gap-2 '><IoIosStar className='text-lg text-yellow-500'></IoIosStar> {news.rating.number}</h2>
                               <h2 className='flex items-center gap-2 '> <FaEye className='text-lg'></FaEye> {news.total_view}</h2>
                           </div>
                           <Link href={`/category/${news.category_id}`}> 
                           <button className='btn bg-blue-500 text-white text-lg'>See other <BsArrowReturnRight></BsArrowReturnRight></button>
                           </Link>
                           
                       </div>
                       </div>
                    
                   </div>
        </div>
    );
};

export default NewDetailsPage;