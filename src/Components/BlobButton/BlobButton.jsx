import React from 'react';
import './BlobButton.css';

const BlobButton = ({ 
  children, 
  onClick, 
  className = "", 
  style = {} 
}) => {
  return (
    <div className={`blob-btn-wrapper ${className}`} style={style}>
      <button className="blob-btn" onClick={onClick}>
        {children}
        <span className="blob-btn__inner">
          <span className="blob-btn__blobs">
            {/* These 4 spans create the animated liquid effect */}
            <span className="blob-btn__blob"></span>
            <span className="blob-btn__blob"></span>
            <span className="blob-btn__blob"></span>
            <span className="blob-btn__blob"></span>
          </span>
        </span>
      </button>

      {/* SVG Filter for the Gooey effect */}
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" style={{ display: 'none' }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="10" />
            <feColorMatrix 
              in="blur" 
              mode="matrix" 
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 21 -7" 
              result="goo" 
            />
            <feBlend in2="goo" in="SourceGraphic" result="mix" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default BlobButton;