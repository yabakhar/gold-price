import { FontAR, FontBoldAR } from "@/constants/fonts";
import { GoldBars } from "@/constants/images";
import Kerat from "@/constants/karat";
import { TimeAgo } from "@/helpers/timeAgo";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { LinearGradient } from "expo-linear-gradient";
import { Timestamp } from "firebase/firestore";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useFirestoreQuery } from "../../hooks/useFirestoreQuery";

export interface GoldPrice {
  id?: string;
  price: number;
  createdAt?: Timestamp;
  updatedAt: Timestamp;
  createdBy?: string;
}

function calculatePriceForKarat(originPrice18k: number, karat: number): number {
  if (karat !== Kerat.KERAT18) return originPrice18k * (24 / 18);
  else return originPrice18k;
}

export default function HomeScreen() {
  const [selectedKerrate, setSelectedKerrate] = useState<Kerat>(Kerat.KERAT18);
  const { data, isLoading, error, refetch, isRefetching } =
    useFirestoreQuery<GoldPrice>(["gold_prices", "latest"], "gold_prices", {
      orderByField: "createdAt",
      orderDirection: "desc",
      limitTo: 1,
      returnSingle: true,
    });

  if (isLoading) return <Text style={styles.loading}>Loading...</Text>;
  if (error) return <Text style={styles.error}>Error fetching products</Text>;

  return (
    <View style={styles.container}>
      <CustomAppBar />
      <LinearGradient
        colors={["#FFECD1", "#FFFFFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.body}
      >
        <View
          style={{
            flex: 1.5,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              height: 160,
              width: 160,
              borderWidth: 1,
              borderRadius: 80,
              borderColor: "#915906C9",
              padding: 10,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                height: "100%",
                width: "100%",
                backgroundColor: "#885509",
                borderRadius: 80,
                overflow: "hidden",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <Image
                source={GoldBars}
                style={{
                  height: "80%",
                  width: "100%",
                }}
              />
            </View>
          </View>
        </View>
        <View
          style={{
            flex: 1.5,
            width: "100%",
            alignItems: "center",
            // justifyContent: "center",
            gap: 10,
          }}
        >
          <Text
            style={{
              fontFamily: FontBoldAR,
              fontSize: 26,
              color: "#5D4015",
            }}
          >
            {"سعر الذهب الآن"}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <Text
              style={{
                fontFamily: FontBoldAR,
                fontSize: 16,
                color: "#000000",
              }}
            >
              {` للغـــرام`}
            </Text>
            <Text
              style={{
                fontFamily: FontBoldAR,
                fontSize: 16,
                color: "#000000",
              }}
            >
              {`${selectedKerrate}K`}
            </Text>
          </View>
          <View
            style={{
              height: 1,
              width: "80%",
              backgroundColor: "#F0D2A4",
            }}
          />
          <Text
            style={{
              color: "#885509",
              fontSize: 60,
              fontFamily: FontBoldAR,
              // fontWeight: "bold",
            }}
          >
            {calculatePriceForKarat(data?.price ?? 0, selectedKerrate).toFixed(
              2
            )}
            <Text
              style={{
                fontFamily: FontBoldAR,
                fontSize: 26,
                color: "#885509",
                // fontWeight: "700",
              }}
            >
              {" د.م"}
            </Text>
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              width: "100%",
            }}
          >
            <Text
              style={{
                fontFamily: FontAR,
                fontSize: 14,
                color: "#00000080",
                textAlign: "right",
              }}
            >
              {TimeAgo(data?.updatedAt ?? "")}
            </Text>
            <Entypo name="back-in-time" size={18} color="#00000080" />
          </View>
        </View>
        <View
          style={{
            flex: 1.6,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              height: 80,
              width: "70%",
              borderRadius: 100,
              borderWidth: 1,
              borderColor: "#8E5707",
              padding: 8,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LinearGradient
              colors={["#935A05", "#262626"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: "100%",
                width: "100%",
                backgroundColor: "red",
                borderRadius: 50,
                flexDirection: "row",
                gap: 10,
                padding: 10,
              }}
            >
              <ToggelKerat
                isSelected={selectedKerrate === Kerat.KERAT24}
                setselected={() => setSelectedKerrate(Kerat.KERAT24)}
                title={"24K"}
              />
              <ToggelKerat
                isSelected={selectedKerrate === Kerat.KERAT18}
                setselected={() => setSelectedKerrate(Kerat.KERAT18)}
                title={"18K"}
              />
            </LinearGradient>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

function ToggelKerat({
  isSelected,
  setselected,
  title,
}: {
  isSelected: boolean;
  setselected: () => void;
  title: string;
}) {
  return (
    <TouchableOpacity
      onPress={setselected}
      style={{
        flex: 1,
        height: "100%",
        backgroundColor: isSelected ? "#EAB308" : "transparent",
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: isSelected ? "#885509" : "white",
          fontSize: 22,
          fontWeight: "600",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

function CustomAppBar() {
  return (
    <View
      style={{
        height: 50,
        width: "100%",
        flexDirection: "row",
        gap: 10,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 45,
          height: 45,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#E0E0E0",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MaterialCommunityIcons
          name="dots-vertical"
          size={26}
          color="#BFBFBF"
        />
      </View>
      <View
        style={{
          flex: 1,
          height: "100%",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontFamily: FontAR,
            fontSize: 15,
            color: "#6B7280",
          }}
        >
          {"سلام ، مرحبا بك"}
        </Text>
        <Text
          style={{
            fontFamily: FontAR,
            fontSize: 15,
            color: "#6B7280",
          }}
        >
          {"-- --"}
        </Text>
      </View>
      <View
        style={{
          height: 50,
          width: 50,
          borderRadius: 25,
          borderWidth: 1,
          borderColor: "#E0E0E0",
          backgroundColor: "#F4F4F4",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Octicons name="person" size={25} color="#999999" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    width: "100%",
    padding: 16,
    gap: 10,
  },
  body: {
    flex: 1,
    width: "100%",
    borderWidth: 1,
    borderColor: "#F1C98D",
    borderRadius: 16,
    gap: 10,
  },
  loading: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
    fontFamily: FontBoldAR,
  },
  error: {
    marginTop: 20,
    textAlign: "center",
    color: "red",
  },
});
