import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";


import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const BestSellers = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("products.json")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const bestSellers = products.filter((item) => item.status === "Best Sellers");

  return (
    <div className='max-w-screen-2xl container mx-auto xl:px-28 px-4'>
     
      <div className='text-center'>
        <h2 className='text-3xl font-bold mb-4'>Best Sellers</h2>
        <p className='text-black/75 capitalize md:w-2/3 mx-auto mb-8'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
          Natus ea quos rerum nihil! Atque ducimus nemo dolore consectetur 
          veritatis harum cum neque hic sed, dolores doloribus magnam 
          ex perspiciatis? Ratione!
        </p>
      </div>

      {/* Swiper */}
      <Swiper
        sliderPerView={1}
        spaceBetween={10}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768:{
            slidesPerView: 3,
            spaceBetween: 40
          },
          1024:{
            slidesPerView: 4,
            spaceBetween: 50,
          },

        }}
        

        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {bestSellers.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="bg-white shadow-md rounded-lg overflow-hidden p-4 text-center">
              <Link to={`/shop/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="mx-auto w-full max-h-[320px] object-contain hover:scale-105 transition-all duration-300"
                />
              </Link>
              <div className="mt-4">
                <h4 className="text-lg font-semibold mb-2">{product.title}</h4>
                <div className="flex justify-between text-sm text-gray-600">
                  <p>{product.category}</p>
                  <p className="font-semibold text-black">${product.price}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BestSellers;
