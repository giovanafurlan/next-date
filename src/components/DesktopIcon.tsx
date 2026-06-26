import { Href, router } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

type DesktopIconProps = {
  title: string;
  icon: ImageSourcePropType;
  route: Href;
  style?: ViewStyle;
};

export default function DesktopIcon({
  title,
  icon,
  route,
  style,
}: DesktopIconProps) {
  return (
    <Pressable
      onPress={() => router.push(route)}
      style={({ pressed }) => [
        styles.container,
        style,
        pressed && styles.pressed,
      ]}
    >
      <Image source={icon} style={styles.icon} />

      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 72,
    alignItems: "center",
    position: "absolute",
  },

  pressed: {
    opacity: 0.8,
    transform: [{ translateY: 1 }],
  },

  icon: {
    width: 55,
    height: 55,
    resizeMode: "contain",
  },

  text: {
    marginTop: 4,
    color: "white",
    fontFamily: "MS Sans Serif",
    fontSize: 11,
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },
});
