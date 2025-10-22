import { StyleSheet, View } from "react-native";
import { Chase } from "react-native-animated-spinkit";

function CustomLoading({
  backgroundColor = "rgba(255, 255, 255, 0.75)",
}: {
  backgroundColor?: string;
}) {
  return (
    <View style={[styles.Container, { backgroundColor }]}>
      <Chase size={48} color={"red"} />
    </View>
  );
}

export default CustomLoading;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
});
