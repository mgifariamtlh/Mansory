import { useEffect, useRef, useState } from 'react';

const LazyImage = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (!imgRef.current) return;

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !isLoaded) {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            if (imgRef.current) {
              imgRef.current.src = src;
              setIsLoaded(true);
            }
          };
          observerRef.current.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '200px',
      threshold: 0.1,
    });

    observerRef.current.observe(imgRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [src, isLoaded]);

  return (
    <img
      ref={imgRef}
      alt={alt}
      className={className}
      {...props}
      src={isLoaded ? src : ''}
    />
  );
};

export default LazyImage;