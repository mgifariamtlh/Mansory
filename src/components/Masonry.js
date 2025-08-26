import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";

const useMedia = (queries, values, defaultValue) => {
  const get = () =>
    values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  const [value, setValue] = useState(get);

  useEffect(() => {
    const handler = () => setValue(get);
    queries.forEach((q) =>
      matchMedia(q).addEventListener("change", handler)
    );
    return () =>
      queries.forEach((q) =>
        matchMedia(q).removeEventListener("change", handler)
      );
  }, [queries]);

  return value;
};

const useMeasure = () => {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return [ref, size];
};

const Masonry = ({ items }) => {
  const columns = useMedia(
    ["(min-width:1500px)", "(min-width:1000px)", "(min-width:600px)", "(min-width:400px)"],
    [5, 4, 3, 2],
    1
  );

  const [containerRef, { width }] = useMeasure();
  const [loadedImages, setLoadedImages] = useState({});
  const [failedImages, setFailedImages] = useState({});

  const observer = useRef(null);

  const grid = useMemo(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const gap = 16;
    const totalGaps = (columns - 1) * gap;
    const columnWidth = (width - totalGaps) / columns;

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = col * (columnWidth + gap);
      const height = child.height / 2;
      const y = colHeights[col];

      colHeights[col] += height + gap;
      return { ...child, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  useEffect(() => {
    // Inisialisasi observer hanya sekali
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-key");
            setLoadedImages((prev) => ({ ...prev, [key]: true }));
            observer.current.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "200px" }
    );
  }, []);

  useLayoutEffect(() => {
    grid.forEach((item) => {
      const el = document.querySelector(`[data-key="${item.id}"]`);
      if (el) {
        gsap.to(el, {
          x: item.x,
          y: item.y,
          width: item.w,
          height: item.h,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    });
  }, [grid]);

  const totalHeight = useMemo(() => {
    if (grid.length === 0) return 0;
    return Math.max(...grid.map((item) => item.y + item.h));
  }, [grid]);

  // Fungsi untuk download gambar
  const handleDownload = async (url, filename) => {
    try {
      const response = await fetch(url, { mode: "cors" });
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
  
      const link = document.createElement("a"); // Buat elemen <a> kosong
      link.href = blobUrl; // Set URL file
      link.download = filename; // Set nama file download
      document.body.appendChild(link); // Masukkan ke dokumen (agar bisa diklik)
      link.click(); // Klik otomatis
      document.body.removeChild(link);  // Bersihkan setelah selesai
  
      // Optional: Hapus blob dari memori setelah selesai
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Gagal mendownload gambar:", error);
    }
  };
  

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: totalHeight }}
    >
      {grid.map((item) => (
        <div
          key={item.id}
          data-key={item.id}
          ref={(el) => {
            if (el && observer.current) observer.current.observe(el);
          }}
          className="absolute box-content overflow-hidden rounded-[10px] shadow-[0px_10px_50px_-10px_rgba(0,0,0,0.2)]"
          style={{
            willChange: "transform, width, height, opacity",
          }}
        >
          {failedImages[item.id] ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-center text-sm text-gray-500">
              Gambar Tidak Ada ({item.id})
            </div>
          ) : loadedImages[item.id] ? (
            <div className="relative w-full h-full">
              <img
                src={item.img}
                alt={item.id}
                className="w-full h-full object-cover"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                }
              />
              <div className="absolute inset-0 group">
                {/* Overlay utama saat hover */}
                <div className="absolute inset-0 bg-black/40 text-white text-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {/*=========== hover gambar =========== */}
                </div>

                {/* Tombol merah di pojok kanan atas, hanya saat hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="absolute top-2 right-2 bg-indigo-500 text-white text-xs px-3 py-2 rounded-md hover:bg-indigo-600 transition font-bold">
                    <i class="uil uil-save text-white text-base mx-1"></i> Simpan
                  </button>
                  <div className="absolute bottom-2 right-2 py-3 transition font-bold">
                    <button 
                      onClick={() => handleDownload(item.img, `image-${item.id}.jpg`)} 
                      className="bg-white text-white text-xs px-3 py-2 rounded-md font-bold mx-1 hover:bg-gray-200"
                    >
                      <i class="uil uil-import text-indigo-500 hover:text-indigo-900 text-base"></i>
                    </button>
                    <button className="bg-white text-white text-xs px-3 py-2 rounded-md font-bold mx-1 hover:bg-gray-200">
                      <i class="uil uil-ellipsis-h text-indigo-500 hover:text-indigo-900 text-base"></i>
                    </button>
                  </div>
                </div>
              </div>


              {/* <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-sm opacity-0 hover:opacity-100 transition-opacity">
                hover gambar
              </div> */}
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm bg-[#eee]">
              Loading...
            </div>
          )}

          

        </div>
      ))}
    </div>
  );
};

export default Masonry;
