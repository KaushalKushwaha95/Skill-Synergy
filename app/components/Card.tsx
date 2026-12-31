
"use client";

import { Dot } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type CardProps = {
  title: string;
  description: string[];
  image: string;
};

const Card = ({ title, description, image }: CardProps) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const threshold = 8;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    setTilt({
      x: y * -threshold,
      y: x * threshold,
    });
  };

  return (
    <div
      className="w-full h-full bg-white rounded-xl shadow-xl overflow-hidden cursor-pointer transition-transform duration-200 ease-out"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >

      {/* Image */}
      <div className="w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={400}
          height={350}
          className="w-full h-44 sm:h-48 md:h-52 lg:h-56 object-cover"
        />
      </div>

      {/* Title */}
      <h3 className="mt-3 px-3 sm:px-4 pt-2 mb-2 font-bold text-base sm:text-lg text-gray-800">
        {title}
      </h3>

      {/* Description */}
      <div className="text-xs sm:text-sm px-3 sm:px-4 pb-5 sm:pb-6 text-gray-600">

        {description.map((item, index) => (
          <div
            key={index}
            className="mt-2 flex items-start gap-1 leading-5"
          >
            <Dot
              size={20}
              className="shrink-0 mt-0.5"
            />

            <p>{item}</p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Card;
