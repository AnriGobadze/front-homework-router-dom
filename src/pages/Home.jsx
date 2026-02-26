import React from 'react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-28 px-4 text-center">
      <h1 className="text-[64px] md:text-[80px] font-bold text-[#23222d] leading-[1.1] tracking-[-0.02em] mb-12">
        Welcome to the <br /> Home page
      </h1>
      
      <button className="bg-[#2a2836] hover:bg-[#1a1923] text-white px-8 py-4 rounded-[14px] text-[15px] font-semibold transition-all shadow-sm">
        Get in Touch
      </button>
    </div>
  );
};

export default Home;