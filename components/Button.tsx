import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        p-[2px] /* This padding creates the border thickness */
        relative
        inline-flex
        items-center
        justify-center
        rounded-full
        bg-gradient-to-r from-[#3333FF] to-[#FF3333] /* Gradient for the border */
        font-bold 
        uppercase
        tracking-wider
        text-sm
        md:text-base
        transition-all 
        duration-300 
        ease-in-out 
        transform 
        hover:scale-105
        group
        focus:outline-none
        focus:ring-2
        focus:ring-offset-2
        focus:ring-offset-black
        focus:ring-blue-400
      "
    >
      <span className="
        w-full
        text-white
        bg-black
        rounded-full
        py-3 
        px-8
        group-hover:bg-transparent /* On hover, reveal the parent's gradient */
        transition-colors
        duration-300
      ">
        {children}
      </span>
    </button>
  );
};

export default Button;
