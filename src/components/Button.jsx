import React from "react";

export const Button = ({ title, colorName, setColor, textColor }) => {
  return (
    <div
      onClick={() => {
        setColor(colorName);
      }}
      style={{ backgroundColor: colorName, color: textColor }}
      className="outline-none  px-4 py-1 rounded-full shadow-lg cursor-pointer"
    >
      {title}
    </div>
  );
};
