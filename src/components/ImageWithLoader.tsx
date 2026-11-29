import { useState, type ImgHTMLAttributes, type Ref } from "react";

type ImageWithLoaderProps = ImgHTMLAttributes<HTMLImageElement> & {
  wrapperClassName?: string;
  imageRef?: Ref<HTMLImageElement>;
};

/** Image frame with a shimmer placeholder and a soft reveal when loaded. */
export default function ImageWithLoader({
  alt,
  className = "",
  wrapperClassName = "",
  imageRef,
  loading = "lazy",
  onLoad,
  onError,
  src,
  ...imageProps
}: ImageWithLoaderProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>();
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const loaded = Boolean(src && loadedSrc === src);
  const failed = Boolean(src && failedSrc === src);
  const settled = loaded || failed;
  const isAbsolutelyPositioned = wrapperClassName.split(/\s+/).includes("absolute");

  return (
    <span
      aria-busy={!settled}
      className={`${isAbsolutelyPositioned ? "" : "relative"} isolate block overflow-hidden bg-slate-100 ${wrapperClassName}`}
    >
      {!settled && (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-10 animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200"
        />
      )}
      <img
        {...imageProps}
        ref={(node) => {
          if (typeof imageRef === "function") imageRef(node);
          else if (imageRef) imageRef.current = node;
        }}
        src={src}
        alt={alt ?? ""}
        loading={loading}
        decoding="async"
        onLoad={(event) => {
          if (src) setLoadedSrc(src);
          onLoad?.(event);
        }}
        onError={(event) => {
          if (src) setFailedSrc(src);
          onError?.(event);
        }}
        className={`transition-[opacity,filter,transform] duration-500 ease-out motion-reduce:transition-none ${
          loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.02] opacity-0 blur-sm"
        } ${className}`}
      />
    </span>
  );
}
