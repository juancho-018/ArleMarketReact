import React from 'react'

const Collections = () => {
  return (
    <div 
      className='relative bg-[url("/images/collection-bg.jpg")] bg-cover bg-center bg-no-repeat xl:px-28 px-4 my-20'
    >
      <div className='relative z-10 h-[580px] flex md:flex-row items-center justify-between'>
        <div className='hidden md:block md:w-1/2'></div>
        <div className='md:w-1/2 text-white md:pl-16 text-center md:text-left'>
          <img src="/images/zara-logo1.png" alt="Zara Logo" className="mb-6 w-[180px] mx-auto md:mx-0" />
          
          <p className='text-lg leading-relaxed mb-6 md:w-2/3'>
            Lustrous yet understated. The new evening wear collection 
            exclusively offered at the reopened Giorgio Armani boutique in 
            Los Angeles.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Collections
