export const TIMELINE_WIDTH = 1414;
export const TIMELINE_HEIGHT = 1405;
export const TIMELINE_ORIGIN = 44.03;

export const RADAR_IMAGE = { width: 1368.16, height: 1374.31 };
export const RADAR_CENTER = { x: TIMELINE_ORIGIN + 688.667, y: 684.449 };
export const RADAR_SWEEP_RADIUS = 620;
export const RADAR_BEAM_DEGREES = 42;
export const RADAR_PERIOD_MS = 7000;
export const RADAR_NODE_SIZE = { width: 49, height: 48 };

export type TimelineEntry = {
  tone: "green" | "red";
  nodeX: number;
  nodeY: number;
  iconDx: number;
  time: string;
  timeDy: number;
  boxX: number;
  boxY: number;
  text: string;
};

export type TimelineDay = {
  id: string;
  label: string;
  marker: string;
  entries: TimelineEntry[];
};

export const timelineTitle = "Intelligence Timeline";

export const timelineDays: TimelineDay[] = [
  {
    id: "day-one",
    label: "DAY ONE",
    marker: "- 1 -",
    entries: [
      { tone: "green", nodeX: 660.97, nodeY: 81.76, iconDx: 11, time: "9:00", timeDy: 70, boxX: 730.97, boxY: 53.76, text: "Finalization of room setup" },
      { tone: "red", nodeX: 961.97, nodeY: 335.76, iconDx: 19, time: "13:00", timeDy: 71, boxX: 984.97, boxY: 255.76, text: "check-in" },
      { tone: "red", nodeX: 956.97, nodeY: 663.76, iconDx: 19, time: "14:00", timeDy: 71, boxX: 940.97, boxY: 584.76, text: "Opening ceremony" },
      { tone: "red", nodeX: 956.97, nodeY: 992.76, iconDx: 19, time: "14:45", timeDy: 71, boxX: 720.97, boxY: 891.76, text: "Room check-in & luggage drop" },
      { tone: "red", nodeX: 639.97, nodeY: 1241.76, iconDx: 19, time: "15:00", timeDy: 71, boxX: 373.97, boxY: 1149.76, text: "Official start of the competition" },
      { tone: "red", nodeX: 383.97, nodeY: 933.76, iconDx: 19, time: "17:00", timeDy: 71, boxX: 186.97, boxY: 864, text: "Coffee break" },
      { tone: "red", nodeX: 146.97, nodeY: 655.76, iconDx: 19, time: "18:00", timeDy: 71, boxX: 28.97, boxY: 563.76, text: "Dinner" },
      { tone: "red", nodeX: 310.97, nodeY: 335.76, iconDx: 41, time: "Evening", timeDy: 71, boxX: 214.97, boxY: 243.76, text: "Debates in the courtyard + games" },
    ],
  },
  {
    id: "day-two",
    label: "DAY TWO",
    marker: "- 2 -",
    entries: [
      { tone: "green", nodeX: 660.97, nodeY: 81.76, iconDx: 11, time: "8:00", timeDy: 70, boxX: 730.97, boxY: 53.76, text: "Breakfast" },
      { tone: "red", nodeX: 961.97, nodeY: 335.76, iconDx: 19, time: "9:45", timeDy: 71, boxX: 984.97, boxY: 255.76, text: "Competition resumes" },
      { tone: "red", nodeX: 892.47, nodeY: 663.76, iconDx: 83.5, time: "after jummuah", timeDy: 71.24, boxX: 940.97, boxY: 584.76, text: "Lunch break" },
      { tone: "red", nodeX: 923.47, nodeY: 992.76, iconDx: 52.5, time: "afternoon", timeDy: 67.24, boxX: 887.47, boxY: 921, text: "Competition continues" },
      { tone: "red", nodeX: 383.97, nodeY: 933.76, iconDx: 19, time: "17:00", timeDy: 71, boxX: 186.97, boxY: 864, text: "Coffee break" },
      { tone: "red", nodeX: 146.97, nodeY: 655.76, iconDx: 19, time: "18:00", timeDy: 71, boxX: 28.97, boxY: 563.76, text: "Dinner" },
      { tone: "red", nodeX: 310.97, nodeY: 335.76, iconDx: 41, time: "Evening", timeDy: 71, boxX: 214.97, boxY: 243.76, text: "Debates in the courtyard + games" },
    ],
  },
  {
    id: "day-three",
    label: "DAY THREE",
    marker: "- 3 -",
    entries: [
      { tone: "green", nodeX: 660.97, nodeY: 81.76, iconDx: 11, time: "8:00", timeDy: 70, boxX: 730.97, boxY: 53.76, text: "Breakfast" },
      { tone: "red", nodeX: 961.97, nodeY: 335.76, iconDx: 19, time: "9:45", timeDy: 71, boxX: 984.97, boxY: 255.76, text: "Competition resumes" },
      { tone: "red", nodeX: 951.47, nodeY: 663.76, iconDx: 24.5, time: "12:00", timeDy: 71.24, boxX: 940.97, boxY: 584.76, text: "Lunch break" },
      { tone: "red", nodeX: 640.47, nodeY: 1246, iconDx: 19, time: "13:00", timeDy: 55, boxX: 391.47, boxY: 1162, text: "Official end of the competition" },
      { tone: "red", nodeX: 383.97, nodeY: 933.76, iconDx: 19, time: "14:00", timeDy: 71, boxX: 186.97, boxY: 864, text: "Bag packing & winner deliberations" },
      { tone: "red", nodeX: 332.47, nodeY: 335.76, iconDx: 19, time: "15:00", timeDy: 71, boxX: 54.47, boxY: 457, text: "Closing ceremony & awards party" },
    ],
  },
];
