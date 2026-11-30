import { useState, useEffect, useRef, CSSProperties } from 'react';

type AppImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: CSSProperties;
  onLoad?: () => void;
  onError?: () => void;
};

export default function AppImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = '',
  priority = false,
  sizes,
  style,
  onLoad,
  onError,
}: AppImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);

  // Cached/local images can finish loading before React attaches the
  // onLoad handler, which would otherwise leave the image stuck at opacity-0.
  // Check the `complete` flag on mount (and when src changes) to recover.
  useEffect(() => {
    if (priority) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      onLoad?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, priority]);

  const handleLoad = () => {
    setLoaded(true);
    onLoad?.();
  };

  // Priority / LCP images must not start at opacity-0 — that tanks PageSpeed LCP.
  const imgClass = priority
    ? className
    : `${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`;

  if (fill) {
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        onError={onError}
        className={`absolute inset-0 h-full w-full object-cover ${imgClass}`}
        style={style}
      />
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={handleLoad}
      onError={onError}
      className={imgClass}
      style={style}
    />
  );
}
