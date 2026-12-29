"use client";
import { Dot, } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
type CardProps = {
  title: string;
  description:string[];
  image: string;
};
const Card = ({ title, description, image }:CardProps) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Adjust the threshold value to control the tilt effect
  const threshold = 12;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -threshold, y: x * threshold });
  };

  return (
    <div
      className="rounded-xl shadow-xl overflow-hidden transition-transform duration-200 ease-out cursor-pointer max-w-100 min-w-100 bg-white"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <Image
        src={image}
        alt={title}
        width={400}
        height={350}
        className="w-full h-70 object-cover"
      />
      <h3 className="mt-3 px-4 pt-3 mb-1 font-bold text-lg text-gray-800">
        {title}
      </h3>
      {/* {
        description.map((item)=>(
        <p className="text-sm px-4 pb-6 text-gray-600 w-5/6">{description}</p>
        ))
      } */}
      <div className="text-sm px-4 pb-6 text-gray-600 w-5/6">
      {description.map((item,index)=>(
        <div key={index} className="mt-1 flex items-center">
            <Dot size={35}/>{item}</div>
      ))}
      </div>
    </div>
  );
};
export default Card;
