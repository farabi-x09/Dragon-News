import React from 'react';
import Marquee from 'react-fast-marquee';

const news = [
    {
        _id: "1",
        title: "Breaking News : Major Event Unfolds in the City",
    },
    {
        _id: "2",
        title: "Breaking News : New Policy Annonced by the Goverment",
    },
    {
        _id: "3",
        title: "Breaking News : Sports Team Wins Championships",
    },
];

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 py-2 px-4 rounded-2xl container mx-auto'>
            <button className='btn bg-yellow-500 text-white'>Latest News</button>
            <Marquee pauseOnHover={true} speed={60} className='text-black'>
               {news.map( n => <span className='text-red-500' key={n.id}>{ n.title}
                <span className="mx-4 text-gray-400">|</span>
               </span>
               )}
            </Marquee>
        </div>
    );
};

export default BreakingNews;