import { ImageSourcePropType } from "react-native";

export type DesktopIconData = {
  title: string;
  icon: ImageSourcePropType;
  left: number;
  top: number;
};

const START_TOP = 100;
const SPACING = 100;

const icons = [
  {
    title: "Message",
    icon: require("../../assets/icons/message.png"),
  },
  {
    title: "CD",
    icon: require("../../assets/icons/cd.png"),
  },
  {
    title: "List",
    icon: require("../../assets/icons/list.png"),
  },
  {
    title: "Map",
    icon: require("../../assets/icons/map.png"),
  },
  {
    title: "Songs",
    icon: require("../../assets/icons/songs.png"),
  },
];

export const desktopIcons: DesktopIconData[] = icons.map((icon, index) => ({
  ...icon,
  left: 20,
  top: START_TOP + index * SPACING,
}));
