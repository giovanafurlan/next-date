import { Href } from "expo-router";
import { ImageSourcePropType } from "react-native";

export type DesktopIconData = {
  title: string;
  route: Href;
  icon: ImageSourcePropType;
  left: number;
  top: number;
};

const START_TOP = 100;
const SPACING = 100;

const baseIcons: Omit<DesktopIconData, "left" | "top">[] = [
  {
    title: "Message",
    route: "/messages",
    icon: require("../../assets/icons/message.png"),
  },
  {
    title: "CD",
    route: "/cd",
    icon: require("../../assets/icons/cd.png"),
  },
  {
    title: "List",
    route: "/list",
    icon: require("../../assets/icons/list.png"),
  },
  {
    title: "Map",
    route: "/map",
    icon: require("../../assets/icons/map.png"),
  },
  {
    title: "Songs",
    route: "/songs",
    icon: require("../../assets/icons/songs.png"),
  },
];

export const desktopIcons: DesktopIconData[] = baseIcons.map((icon, index) => ({
  ...icon,
  left: 20,
  top: START_TOP + index * SPACING,
}));