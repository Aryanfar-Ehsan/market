"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "World of Warcraft Gold",
      description: "Boost your game with instant gold delivery.",
      price: "$29.99",
      img: "https://uploadkon.ir/uploads/139e14_25420.jpg",
    },
    {
      id: 2,
      name: "Diablo IV Boost",
      description: "Get powerful gear and boosts instantly.",
      price: "$49.99",
      img: "https://uploadkon.ir/uploads/b27014_2516137707798-c7ed8111c2-c.jpg",
    },
    {
      id: 3,
      name: "Overwatch Skins",
      description: "Exclusive skins for your heroes.",
      price: "$19.99",
      img: "https://uploadkon.ir/uploads/e3bf14_25wow-mop-honor-points-farm.jpg",
    },
    {
      id: 4,
      name: "Hearthstone Packs",
      description: "Open legendary packs and cards.",
      price: "$9.99",
      img: "https://uploadkon.ir/uploads/7eb714_25Screenshot-2025-09-14-155527.jpg",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-white">
        Featured Products
      </h1>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="max-w-3xl mx-auto"
      >
        {products.map((p) => (
          <SwiperSlide key={p.id}>
            <div className="bg-[#1a1e2a] rounded-xl shadow-lg overflow-hidden">
              <div className="w-48 h-48 mx-auto mt-4">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="p-4 text-center">
                <h2 className="text-xl font-semibold text-white">{p.name}</h2>
                <p className="text-gray-400">{p.description}</p>
                <p className="text-lg font-bold mt-2 text-white">{p.price}</p>
                <button className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
