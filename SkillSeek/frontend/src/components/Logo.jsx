import React from 'react';
import logo from '../images/logo.png';

const Logo = ({ className = "w-10 h-10" }) => {
  return (
    <img 
      src={logo} 
      alt="SkillSeek Logo" 
      className={`${className} object-contain`}
    />
  );
};

export default Logo;