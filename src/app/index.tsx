import DesktopIcon from "@/components/DesktopIcon";
import { desktopIcons } from "@/data/desktopIcons";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {desktopIcons.map((item) => (
        <DesktopIcon
          key={item.title}
          title={item.title}
          icon={item.icon}
          onPress={() => console.log(item.title)}
          style={{ left: item.left, top: item.top }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
