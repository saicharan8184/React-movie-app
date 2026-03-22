import React from 'react'

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-40">
      <svg
        className="w-12 h-12 text-white-300 animate-spin fill-white"
        viewBox="0 0 100 101"
      >
        <path
          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858..."
          fill="currentColor"
        />
        <path
          d="M93.9676 39.0409C96.393 38.4038..."
          fill="currentFill"
        />
      </svg>
    </div>
  );
};

export default Spinner