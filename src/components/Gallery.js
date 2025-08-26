import React, { useState, useEffect, useRef, useMemo, } from "react";
import Masonry from "./Masonry";

const Gallery = () => {
  const allIds = [
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    20, 21, 22, 23, 24, 25, 29, 30, 31, 32,
    33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
    43, 44, 45, 46, 47, 48, 49, 50, 51, 52,
    53, 54, 55, 56, 57, 58, 59, 60, 61, 62,
  ];

  const [visibleCount, setVisibleCount] = useState(20);
  const scrollContainerRef = useRef(null);

  const loadMore = () => {
    setVisibleCount((prev) => {
      const next = prev + 15;
      return next > allIds.length ? allIds.length : next;
    });
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const nearBottom = scrollTop + clientHeight >= scrollHeight - 300;
      console.log("Div scroll — nearBottom:", nearBottom);
      if (nearBottom) {
        loadMore();
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const items = useMemo(() => {
    return allIds.slice(0, visibleCount).map((id, index) => {
      const width = 1080;
      const seed = id; //gunakan id sebagai seed agar tinggi tetap
      const heightOriginal = (seed * 37) % 600 + 1200; // deterministik
      const heightScaled = Math.floor(heightOriginal / 3);
  
      return {
        id,
        img: `https://picsum.photos/id/${id}/${width}/${heightOriginal}`,
        url: `https://example.com/item-${index + 1}`,
        height: heightScaled,
      };
    });
  }, [visibleCount]);

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full h-screen overflow-auto px-4"
    >
      <Masonry items={items} />
    </div>
  );
};

export default Gallery;

  // const items = allIds.slice(0, visibleCount).map((id, index) => {
  //   const width = 1080;
  //   const heightOriginal = Math.floor(Math.random() * 600) + 1200;
  //   const heightScaled = Math.floor(heightOriginal / 3);

  //   return {
  //     id,
  //     img: `https://picsum.photos/id/${id}/${width}/${heightOriginal}`,
  // url: `https://example.com/item-${index + 1}`,
  //     height: heightScaled,
  //   };
  // });
