
import React from "react";

const Loader = ({ fullScreen = true, size = "16", color = "blue-600" }) => {
  const spinner = (
    <div className={`animate-spin rounded-full h-${size} w-${size} border-t-4 border-${color}`}></div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-50 z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex justify-center items-center">{spinner}</div>;
};

export default Loader;
