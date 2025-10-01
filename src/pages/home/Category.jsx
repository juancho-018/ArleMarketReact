import React from "react";
import { Link } from "react-router-dom";

const companyLogo = [
  { id: 1, img: "/images/company/logographic.jpg" },
  { id: 2, img: "/images/company/logosalva.jpg" },
  { id: 3, img: "/images/company/golden.jpg" },
  { id: 4, img: "/images/company/furniture.jpg" },
  { id: 5, img: "/images/company/travel.jpg" },
];

const Category = () => {
  return (
    <div className="max-w-screen-2xl mx-auto container xl:px-28 px-4 py-28">
      
      {/* Logos de empresas */}
      <div className="flex items-center justify-around flex-wrap gap-4 py-5">
        {companyLogo.map(({ id, img }) => (
          <div key={id}>
            <img src={img} alt={`Company ${id}`} className="h-16 object-contain" />
          </div>
        ))}
      </div>

      {/* Categorías */}
    <div className='mt-8 flex flex-col md:flex-row items-center gap-4'>
        <p className="font-semibold uppercase md:-rotate-90 bg-black text-white md:p-1.5 p-2 rounded-sm inline-flex">
          Explore new and popular styles
        </p>

        <div>
            <Link to="/"><img src="/images/category/image1.jpg" alt="Category 1" className="w-full hover:scale-105
            transition-all duration-200" /></Link>
        </div>
    
        <div className="md:w-1/2">
            <div className='grid grid-cols-2 gap-2'>
            <Link to="/"><img src="/images/category/image2.jpg" alt="Category 2" className='w-full hover:scale-105
            transition-all duration-200' /></Link>
            <Link to="/"><img src="/images/category/image3.jpg" alt="Category 3" className='w-full hover:scale-105
            transition-all duration-200' /></Link>
            <Link to="/"><img src="/images/category/image4.jpg" alt="Category 4" className='w-full hover:scale-105
            transition-all duration-200' /></Link>
            <Link to="/"><img src="/images/category/image5.jpg" alt='Category 5' className='w-full hover:scale-105
            transition-all duration-200' /></Link>
        </div>
        </div>
    </div>
    </div>
  );
};

export default Category;
