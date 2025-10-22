import CustomLoading from "@/components/customLoading";
import UpdateAvailable from "@/components/updateAvailable";
import queryClient from "@/services/Query/queryQlient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import * as Updates from "expo-updates";
import React, { useCallback, useEffect, useState } from "react";
import { AppState, AppStateStatus, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const FONT_CONFIG = {
    FontAR: require("../assets/fonts/Expo-Arabic-Book.ttf"),
    FontBoldAR: require("../assets/fonts/Expo-Bold.ttf"),
  };

  const [loading, setLoading] = useState(true);
  const [fontsLoaded] = useFonts(FONT_CONFIG);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  const checkForUpdates = async () => {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        setUpdateAvailable(true);
      }
    } catch (error) {
      console.warn("Expo update check failed:", error);
    }
  };

  const handleAppStateChange = useCallback((nextAppState: AppStateStatus) => {
    if (nextAppState === "active") {
      checkForUpdates();
    }
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );
    return () => subscription.remove();
  }, [handleAppStateChange]);

  useEffect(() => {
    if (fontsLoaded) {
      (async () => {
        await SplashScreen.hideAsync();
        setLoading(false);
      })();
    }
  }, [fontsLoaded]);

  if (loading) {
    return (
      <View style={{ flex: 1 }}>
        <CustomLoading />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <UpdateAvailable
              onPress={async () => {
                try {
                  await Updates.fetchUpdateAsync();
                  await Updates.reloadAsync();
                } catch (e) {
                  console.log("Update reload failed", e);
                }
              }}
              updateAvailable={updateAvailable}
            />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(home)" />
            </Stack>
          </SafeAreaView>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
