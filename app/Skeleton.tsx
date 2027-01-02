"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

export type SkeletonTone = "light" | "dark";

interface SkeletonBlockProps {
  tone?: SkeletonTone;
  className?: string;
}

export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({
  tone = "light",
  className = "",
}) => (
  <div
    aria-hidden="true"
    className={`${tone === "dark" ? "skeleton-shimmer-dark" : "skeleton-shimmer"} ${className}`}
  />
);

export interface SkeletonImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string;
  fallbackSrc?: string;
  tone?: SkeletonTone;
  containerClassName?: string;
  skeletonClassName?: string;
  /** Optional subtle shimmer overlay while upstream metadata/URL is actively refreshing */
  refreshing?: boolean;
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  fallbackSrc,
  alt = "",
  tone = "light",
  className = "",
  containerClassName = "relative block w-full h-full overflow-hidden",
  skeletonClassName = "",
  refreshing = false,
  loading = "lazy",
  decoding = "async",
  onLoad,
  onError,
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc((prev) => {
      if (prev !== src) {
        setLoaded(false);
        return src;
      }
      return prev;
    });
  }, [src]);

  // Immediately reveal images that already finished loading from browser cache before hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  const handleLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      setLoaded(true);
      onLoad?.(e);
    },
    [onLoad],
  );

  const handleError = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (fallbackSrc && currentSrc !== fallbackSrc) {
        setCurrentSrc(fallbackSrc);
        return;
      }
      setLoaded(true);
      onError?.(e);
    },
    [fallbackSrc, currentSrc, onError],
  );

  const shimmerClass =
    tone === "dark" ? "skeleton-shimmer-dark" : "skeleton-shimmer";

  return (
    <span className={containerClassName}>
      {(!loaded || refreshing) && (
        <span
          aria-hidden="true"
          className={`${shimmerClass} !absolute inset-0 z-[1] pointer-events-none transition-opacity duration-300 ${
            loaded && refreshing ? "opacity-45" : "opacity-100"
          } ${skeletonClassName}`}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} transition-[opacity,transform] duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        {...rest}
      />
    </span>
  );
};
