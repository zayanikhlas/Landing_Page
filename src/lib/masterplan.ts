export const MASTERPLAN_WIDTH = 1441;
export const MASTERPLAN_HEIGHT = 810;
export const MASTERPLAN_ASPECT = MASTERPLAN_HEIGHT / MASTERPLAN_WIDTH;

// Polygon coords from ghafwoods are in 2880×1620 space (layer PNG size)
const COORD_SCALE = MASTERPLAN_WIDTH / 2880;

export const OVERLAY_IMAGES: Record<string, string> = {
  serra: "/masterplan/overlay-serra.png",
  capria: "/masterplan/overlay-capria.png",
  cilia: "/masterplan/overlay-cilia.png",
  lacina: "/masterplan/overlay-lacina.png",
  distrikt: "/masterplan/overlay-distrikt.png",
};

function scaleCoords(coords: number[]): string {
  const pts: string[] = [];
  for (let i = 0; i < coords.length; i += 2) {
    pts.push(
      `${Math.round(coords[i] * COORD_SCALE)},${Math.round(coords[i + 1] * COORD_SCALE)}`
    );
  }
  return pts.join(" ");
}

const capriaBase = [
  222, 367, 236, 359, 275, 350, 318, 337, 363, 329, 412, 320, 449, 309, 484, 301, 508,
  301, 544, 307, 584, 307, 624, 297, 662, 301, 707, 306, 746, 303, 788, 294, 829, 275,
  862, 258, 885, 246, 917, 234, 955, 225, 984, 223, 1017, 231, 1045, 240, 1077, 250,
  1080, 264, 1094, 280, 1102, 301, 1104, 323, 1102, 345, 1097, 362, 1085, 372, 1052, 369,
  1027, 368, 1005, 366, 991, 365, 978, 363, 965, 365, 950, 368, 934, 370, 909, 371, 891,
  375, 863, 380, 832, 381, 811, 382, 796, 390, 774, 410, 746, 430, 712, 445, 685, 457,
  656, 458, 633, 462, 615, 466, 599, 469, 582, 472, 566, 473, 543, 475, 519, 471, 489,
  467, 456, 471, 420, 478, 390, 479, 354, 471, 319, 454, 276, 424, 248, 413, 222, 385,
  220, 371,
];

const distriktBase = [
  1097.48, 260.64, 1075.94, 266.02, 1060.86, 302.64, 1060.86, 340.34, 1097.48, 374.8,
  1113.63, 412.5, 1149.17, 436.19, 1223.49, 436.19, 1233.18, 418.96, 1221.33, 392.03,
  1217.02, 375.88, 1212.72, 366.18, 1208.41, 356.49, 1198.72, 347.88, 1194.41, 338.18,
  1194.41, 336.03, 1197.64, 326.33, 1197.64, 310.18, 1199.79, 310.18, 1203.02, 289.72,
  1201.95, 289.72, 1204.1, 271.41, 1201.95, 269.25, 1190.1, 269.25, 1192.25, 259.56,
  1192.25, 252.02, 1194.41, 249.87, 1193.33, 241.25, 1196.56, 239.1, 1196.56, 236.94,
  1189.02, 229.4, 1189.02, 227.25, 1183.64, 219.71, 1173.94, 219.71, 1173.94, 214.33,
  1176.1, 213.25, 1176.1, 208.94, 1170.71, 202.48, 1168.56, 202.48, 1168.56, 198.17,
  1165.33, 194.94, 1121.17, 194.94, 1121.17, 199.25, 1113.63, 200.32, 1112.55, 210.02,
  1105.02, 210.02,
];

const serraCoords = [
  1566, 586, 1641, 592, 1767, 602, 1813, 605, 1837, 616, 1852, 639, 1855, 658, 1857, 677,
  1845, 711, 1837, 738, 1836, 761, 1845, 778, 1869, 799, 1902, 815, 1937, 826, 1967, 843,
  2001, 871, 2030, 904, 2056, 936, 2059, 963, 2046, 989, 2020, 1014, 1990, 1035, 1943, 1050,
  1906, 1056, 1874, 1055, 1836, 1045, 1784, 1037, 1723, 1035, 1681, 1040, 1638, 1034, 1603,
  1019, 1577, 989, 1542, 932, 1482, 835, 1418, 729, 1394, 685, 1392, 663, 1402, 635, 1420,
  618, 1457, 600, 1495, 597, 1532, 594, 1561, 586,
];

const ciliaCoords = [
  1060, 741, 1163, 741, 1190, 746, 1291, 779, 1320, 813, 1397, 977, 1423, 1032, 1426, 1085,
  1426, 1152, 1412, 1199, 1392, 1224, 1335, 1266, 1180, 1348, 1126, 1364, 1078, 1367, 1044,
  1370, 965, 1356, 888, 1327, 848, 1298, 824, 1271, 806, 1237, 787, 1182, 758, 1133, 715,
  1094, 658, 1059, 626, 1022, 602, 969, 601, 927, 620, 871, 655, 837, 710, 816, 801, 781,
  837, 773, 880, 768, 938, 760, 1021, 744, 1060, 741,
];

const lacinaCoords = [
  1866, 1111, 2003, 1105, 2016, 1066, 2060, 1039, 2089, 1053, 2147, 1034, 2175, 1045, 2192,
  1040, 2207, 1052, 2232, 1050, 2263, 1069, 2248, 1097, 2240, 1116, 2277, 1140, 2293, 1151,
  2287, 1172, 2272, 1188, 2183, 1217, 1415, 1490, 1363, 1511, 1336, 1503, 1275, 1411, 1275,
  1384, 1331, 1336, 1331, 1315, 1338, 1302, 1373, 1289, 1397, 1262, 1460, 1225, 1543, 1203,
  1553, 1211, 1627, 1156, 1638, 1114, 1657, 1079, 1739, 1048, 1802, 1053, 1831, 1063, 1865,
  1085, 1860, 1100,
];

const capriaScaled = capriaBase.map((v) => Math.round(v * 1.6));
const distriktScaled = distriktBase.map((v) => Math.round(v * 1.73));

export type NeighbourhoodId =
  | "serra"
  | "cilia"
  | "lacina"
  | "distrikt"
  | "capria";

export interface NeighbourhoodLabel {
  id: NeighbourhoodId;
  name: string;
  top: string;
  left: string;
  width?: number;
  lineDirection: "vertical" | "horizontal";
  lineLength: number;
  ctaOffset: { marginTop: string; marginLeft?: string };
  h2Offset?: { marginLeft: string; marginBottom: string };
  href: string;
  polygonPoints: string;
}

export const neighbourhoodLabels: NeighbourhoodLabel[] = [
  {
    id: "serra",
    name: "Serra",
    top: "37%",
    left: "63%",
    lineDirection: "vertical",
    lineLength: 100,
    ctaOffset: { marginTop: "9%" },
    href: "/neighbourhoods/serra",
    polygonPoints: scaleCoords(serraCoords),
  },
  {
    id: "cilia",
    name: "Cilia",
    top: "64%",
    left: "14%",
    width: 170,
    lineDirection: "horizontal",
    lineLength: 180,
    ctaOffset: { marginTop: "-11%", marginLeft: "81%" },
    h2Offset: { marginLeft: "-60%", marginBottom: "-11%" },
    href: "/neighbourhoods/cilia",
    polygonPoints: scaleCoords(ciliaCoords),
  },
  {
    id: "lacina",
    name: "Lacina",
    top: "50%",
    left: "71%",
    width: 170,
    lineDirection: "vertical",
    lineLength: 140,
    ctaOffset: { marginTop: "6%" },
    href: "/neighbourhoods/lacina",
    polygonPoints: scaleCoords(lacinaCoords),
  },
  {
    id: "distrikt",
    name: "Distrikt",
    top: "5%",
    left: "65%",
    width: 170,
    lineDirection: "vertical",
    lineLength: 140,
    ctaOffset: { marginTop: "6%" },
    href: "/neighbourhoods/distrikt",
    polygonPoints: scaleCoords(distriktScaled),
  },
  {
    id: "capria",
    name: "Capria",
    top: "13%",
    left: "35%",
    width: 200,
    lineDirection: "vertical",
    lineLength: 140,
    ctaOffset: { marginTop: "6%" },
    href: "/neighbourhoods/capria",
    polygonPoints: scaleCoords(capriaScaled),
  },
];
