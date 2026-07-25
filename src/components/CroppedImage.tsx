import { imageCrops } from "../data/crops";

type CroppedImageProps = {
  src: string;
  alt?: string;
  className?: string;
};

export function CroppedImage({ src, alt = "", className = "" }: CroppedImageProps) {
  const crop = imageCrops[src];

  if (!crop) {
    return <img loading="lazy" decoding="async" src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
  }

  return (
    <img loading="lazy" decoding="async"
      src={src}
      alt={alt}
      className={`absolute max-w-none ${className}`}
      style={{
        left: `${crop.left}%`,
        top: `${crop.top}%`,
        width: `${crop.width}%`,
        height: `${crop.height}%`,
      }}
    />
  );
}
