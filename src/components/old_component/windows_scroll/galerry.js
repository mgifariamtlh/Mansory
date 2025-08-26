// Gallery.js
import React, { useState, useEffect } from "react";
import Masonry from "./Masonry";

const Gallery = () => {
  const allIds = [
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    20, 21, 22, 23, 24, 25, 29, 30, 31, 32,
    33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
    43, 44, 45, 46, 47, 48, 49, 50, 51, 52,
    53, 54, 55, 56, 57, 58, 59, 60, 61, 62,
  ];

  const [visibleCount, setVisibleCount] = useState(15);

  const loadMore = () => {
    setVisibleCount((prev) => {
      const next = prev + 15;
      return next > allIds.length ? allIds.length : next;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;
    //   console.log("nearBottom:", nearBottom);
      if (nearBottom) {
        loadMore();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update item list sesuai jumlah visibleCount
  const items = allIds.slice(0, visibleCount).map((id, index) => {
    const width = 1080;
    const heightOriginal = Math.floor(Math.random() * 600) + 1200;
    const heightScaled = Math.floor(heightOriginal / 3);

    return {
      id: id, // Gunakan id dari allIds
      img: `https://picsum.photos/id/${id}/${width}/${heightOriginal}`,
      url: `https://example.com/item-${index + 1}`,
      height: heightScaled,
    };
  });
  // console.log("Visible Count:", visibleCount);
  // console.log("Items:", items);
  // const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;
  //     console.log("nearBottom:", nearBottom);
  return <Masonry items={items} />;
};

export default Gallery;
