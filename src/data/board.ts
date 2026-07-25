export const BOARD_WIDTH = 1495;
export const BOARD_TOP = 900;
export const BOARD_HEIGHT = 1760;

export type BoardLayer = {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
  innerWidth: number;
  innerHeight: number;
  radius?: number;
  opacity?: number;
  flipY?: boolean;
  src: string;
};

export type BoardCaption = {
  left: number;
  top: number;
  width: number;
  align: "left" | "center";
  year: string;
  text: string;
  photo?: BoardLayer;
};

export type BoardString = {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
  length: number;
  src: string;
};

export type BoardBackdrop = {
  left: number;
  top: number;
  width: number;
  height: number;
  src: string;
};

export const boardBackdrop: BoardBackdrop[] = [
  { left: -552, top: 883, width: 2511.18, height: 1739.25, src: "/images/evidence-board/board-paper.webp" },
  { left: -151.47, top: 872.79, width: 867.93, height: 593.25, src: "/images/evidence-board/board-strip.webp" },
  { left: 1012, top: 1967, width: 867.93, height: 593.25, src: "/images/evidence-board/board-strip.webp" },
];

export const boardStrings: BoardString[] = [
  { left: 479, top: 1246, width: 532.7, height: 170.32, rotate: 17.73, length: 559.27, src: "/images/evidence-board/string-01.svg" },
  { left: 412, top: 1416, width: 600, height: 652, rotate: -47.38, length: 886.06, src: "/images/evidence-board/string-02.svg" },
  { left: 470, top: 1416, width: 542, height: 417, rotate: -37.57, length: 683.85, src: "/images/evidence-board/string-03.svg" },
  { left: 412, top: 2068, width: 350, height: 170, rotate: -154.09, length: 389.1, src: "/images/evidence-board/string-04.svg" },
  { left: 762, top: 2238, width: 0, height: 285, rotate: -90, length: 285, src: "/images/evidence-board/string-05.svg" },
  { left: 762, top: 1984, width: 279, height: 254, rotate: -42.31, length: 377.3, src: "/images/evidence-board/string-06.svg" },
  { left: 289, top: 1400, width: 752, height: 584, rotate: -142.17, length: 952.14, src: "/images/evidence-board/string-07.svg" },
  { left: 762, top: 2168, width: 366, height: 70, rotate: -10.83, length: 372.63, src: "/images/evidence-board/string-08.svg" },
  { left: 289, top: 1400, width: 839, height: 768, rotate: -137.53, length: 1137.43, src: "/images/evidence-board/string-09.svg" },
  { left: 144, top: 1400, width: 145, height: 276, rotate: 117.72, length: 311.77, src: "/images/evidence-board/string-10.svg" },
  { left: 762, top: 1169, width: 250, height: 247, rotate: 44.65, length: 351.44, src: "/images/evidence-board/string-11.svg" },
  { left: 479, top: 1169, width: 283, height: 77, rotate: 164.78, length: 293.29, src: "/images/evidence-board/string-12.svg" },
];

export const boardPhotos: BoardLayer[] = [
  {
    left: 124,
    top: 1169,
    width: 256.12,
    height: 281.59,
    rotate: -10.75,
    innerWidth: 214,
    innerHeight: 246,
    radius: 33,
    src: "/images/evidence-board/board-vault.webp",
  },
  {
    left: 631.66,
    top: 1128.56,
    width: 287.67,
    height: 221.88,
    rotate: -1.83,
    innerWidth: 281,
    innerHeight: 213,
    radius: 12,
    src: "/images/evidence-board/board-photo-d.webp",
  },
  {
    left: 1078.01,
    top: 1192,
    width: 379.85,
    height: 305.2,
    rotate: 17.93,
    innerWidth: 330,
    innerHeight: 214,
    radius: 10,
    src: "/images/evidence-board/board-photo-e.webp",
  },
  {
    left: 77,
    top: 1637,
    width: 276.73,
    height: 308.91,
    rotate: -4.45,
    innerWidth: 255,
    innerHeight: 290,
    src: "/images/evidence-board/board-photo-a.webp",
  },
  {
    left: 1229.01,
    top: 1786,
    width: 228,
    height: 174,
    rotate: 0,
    innerWidth: 228,
    innerHeight: 174,
    radius: 3,
    src: "/images/evidence-board/board-photo-f.webp",
  },
  {
    left: 990.02,
    top: 1794.85,
    width: 370.98,
    height: 303.3,
    rotate: 15.1,
    innerWidth: 323,
    innerHeight: 227,
    radius: 37,
    src: "/images/evidence-board/board-photo-b.webp",
  },
  {
    left: 226,
    top: 1805,
    width: 372.85,
    height: 206,
    rotate: 0,
    innerWidth: 372.85,
    innerHeight: 206,
    src: "/images/evidence-board/board-note.webp",
  },
  {
    left: 1053.01,
    top: 1979,
    width: 351.99,
    height: 288.85,
    rotate: -19.04,
    innerWidth: 303,
    innerHeight: 201,
    radius: 9,
    src: "/images/evidence-board/board-photo-c.webp",
  },
  {
    left: 215,
    top: 1979,
    width: 224,
    height: 297,
    rotate: 0,
    innerWidth: 224,
    innerHeight: 297,
    radius: 42,
    src: "/images/evidence-board/board-present-day.webp",
  },
];

export const boardCaptions: BoardCaption[] = [
  {
    left: 252,
    top: 1208,
    width: 353,
    align: "center",
    year: "1966",
    text: "the rophy disappears",
    photo: {
      left: 45.25,
      top: 9.38,
      width: 262.49,
      height: 324.22,
      rotate: -2.14,
      innerWidth: 250.9,
      innerHeight: 315.07,
      radius: 50,
      src: "/images/evidence-board/board-trophy-1966.webp",
    },
  },
  {
    left: 938,
    top: 1360,
    width: 324,
    align: "center",
    year: "1967 - 2026",
    text: "no evidence",
    photo: {
      left: 0,
      top: 0,
      width: 324,
      height: 291.8,
      rotate: 0,
      innerWidth: 324,
      innerHeight: 291.8,
      radius: 57,
      src: "/images/evidence-board/board-no-evidence.webp",
    },
  },
  {
    left: 64,
    top: 2295,
    width: 557,
    align: "left",
    year: "present day",
    text: "the abandoned town is discovered",
  },
];

export const boardMilestones = [
  {
    year: "1966",
    text: "the rophy disappears",
    photo: "/images/evidence-board/board-trophy-1966.webp",
  },
  {
    year: "1967 - 2026",
    text: "no evidence",
    photo: "/images/evidence-board/board-no-evidence.webp",
  },
  {
    year: "present day",
    text: "the abandoned town is discovered",
    photo: "/images/evidence-board/board-present-day.webp",
  },
];
