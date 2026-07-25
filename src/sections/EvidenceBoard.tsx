import { CroppedImage } from "../components/CroppedImage";
import { DesignCanvas } from "../components/DesignCanvas";
import { Reveal } from "../components/Reveal";
import {
  BOARD_HEIGHT,
  BOARD_TOP,
  BOARD_WIDTH,
  boardBackdrop,
  boardCaptions,
  boardMilestones,
  boardPhotos,
  boardStrings,
} from "../data/board";
import type { BoardLayer } from "../data/board";
import { useMediaQuery } from "../hooks/useMediaQuery";

function Layer({ layer, offset = BOARD_TOP }: { layer: BoardLayer; offset?: number }) {
  return (
    <div
      className="absolute flex items-center justify-center"
      style={{
        left: layer.left,
        top: layer.top - offset,
        width: layer.width,
        height: layer.height,
        opacity: layer.opacity ?? 1,
      }}
    >
      <div
        className="relative"
        style={{
          width: layer.innerWidth,
          height: layer.innerHeight,
          borderRadius: layer.radius ?? 0,
          overflow: "hidden",
          transform: `rotate(${layer.rotate}deg)${layer.flipY ? " scaleY(-1)" : ""}`,
        }}
      >
        <CroppedImage src={layer.src} />
      </div>
    </div>
  );
}

function DesktopBoard() {
  return (
    <DesignCanvas width={BOARD_WIDTH} height={BOARD_HEIGHT}>
      {boardBackdrop.map((layer, index) => (
        <img loading="lazy" decoding="async"
          key={`backdrop-${index}`}
          src={layer.src}
          alt=""
          className="absolute max-w-none"
          style={{
            left: layer.left,
            top: layer.top - BOARD_TOP,
            width: layer.width,
            height: layer.height,
          }}
        />
      ))}

      {boardStrings.map((string, index) => (
        <div
          key={`string-${index}`}
          className="absolute flex items-center justify-center"
          style={{
            left: string.left,
            top: string.top - BOARD_TOP,
            width: string.width,
            height: string.height,
          }}
        >
          <img loading="lazy" decoding="async"
            src={string.src}
            alt=""
            className="max-w-none"
            style={{ width: string.length, height: 16, transform: `rotate(${string.rotate}deg)` }}
          />
        </div>
      ))}

      {boardPhotos.map((layer, index) => (
        <Layer key={`photo-${index}`} layer={layer} />
      ))}

      {boardCaptions.map((caption) => (
        <div
          key={caption.year}
          className="absolute flex flex-col gap-[18px]"
          style={{
            left: caption.left,
            top: caption.top - BOARD_TOP,
            width: caption.width,
            alignItems: caption.align === "center" ? "center" : "flex-start",
          }}
        >
          {caption.photo && (
            <div className="relative" style={{ width: caption.photo.width, height: caption.photo.height }}>
              <Layer layer={caption.photo} offset={0} />
            </div>
          )}
          <div
            className="flex flex-col gap-3 font-dossier text-blood-deep capitalize"
            style={{ textAlign: caption.align, width: "100%" }}
          >
            <p className="text-[48px] leading-[43px]">{caption.year}</p>
            <p className="text-[32px] leading-[43px]">{caption.text}</p>
          </div>
        </div>
      ))}
    </DesignCanvas>
  );
}

function MobileBoard() {
  return (
    <div className="relative flex flex-col gap-10 px-5 py-12">
      <img loading="lazy" decoding="async"
        src="/images/evidence-board/board-paper.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {boardMilestones.map((item, index) => (
        <Reveal key={item.year} delay={index * 100} className="relative">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-[300px] w-full max-w-[280px] overflow-hidden rounded-[24px]">
              <CroppedImage src={item.photo} />
            </div>
            <div className="text-center font-dossier text-blood-deep capitalize">
              <p className="text-[28px]">{item.year}</p>
              <p className="text-[18px]">{item.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function EvidenceBoard() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <section className="relative overflow-hidden bg-void">
      {isDesktop ? <DesktopBoard /> : <MobileBoard />}
    </section>
  );
}
