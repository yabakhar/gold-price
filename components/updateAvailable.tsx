import { FontAR, FontBoldAR } from "@/constants/fonts";
import { Text, TouchableOpacity } from "react-native";

function UpdateAvailable({
  onPress,
  updateAvailable,
}: {
  onPress: () => void;
  updateAvailable: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#f1a423",
        paddingVertical: 10,
        paddingHorizontal: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        display: updateAvailable ? "flex" : "none",
      }}
    >
      <Text style={{ color: "white", fontWeight: "600", fontFamily: FontAR }}>
        {"تحديث"}
      </Text>
      <Text
        style={{ color: "#FFF", fontWeight: "600", fontFamily: FontBoldAR }}
      >
        {"🚀 كاين تحديث جديد!"}
      </Text>
    </TouchableOpacity>
  );
}

export default UpdateAvailable;
