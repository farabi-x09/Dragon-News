// import LeftSidebar from "@/components/homepage/news/LeftSidebar";
// import RightSidebar from "@/components/homepage/news/RightSidebar";
// import Image from "next/image";

import { redirect } from "next/navigation";

// const getCategories = async () => {
//   const res = await fetch(
//     " https://openapi.programming-hero.com/api/news/categories",
//   );

//   const data = await res.json();

//   return data.data;
// };

// const getNewsByCategoryId = async (category_id) => {
//   const res = await fetch(
//     ` https://openapi.programming-hero.com/api/news/category/${category_id}`,
//   );

//   const data = await res.json();

//   return data.data;
// };

//  function Home() {
  // const categories = await getCategories();
  // // console.log(categories.news_category);
  // const news = await getNewsByCategoryId('03');
  // // console.log(news,'newss');
  // return (
  //   <div className="container mx-auto grid grid-cols-12 my-[60]">
      
  //     <div className=" col-span-3">
     
  //     <LeftSidebar categories={categories} activeId={'01'}></LeftSidebar>
  //     </div>
  //     <div className="font-bold bg-purple-100 col-span-6">
  //       <div className="space-y-4">

  //       {
  //         news.map(n=>{
  //           return <div key={n._id} className="p-6 rounded-md border"> {n.title}</div>
  //         })
  //       }
  //       </div>
  //     </div>
  //     <div className=" col-span-3">
  //     <RightSidebar></RightSidebar>
  //     </div>
  //   </div>
  // );
// }
// export default Home

const default_category_id = "01";
const Home = async ( ) => {
 redirect(`/category/${default_category_id}`)
};

export default Home