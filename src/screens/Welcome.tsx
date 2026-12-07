import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import { LogoBadge } from "../components/LogoBadge";
import { Tap } from "../components/kit";
import { COVER_IMAGE } from "../data/tours";
import { C, F, R } from "../theme";

const NATIVE_DRIVER = Platform.OS !== "web";

export function SplashScreen() {
  const { go } = useApp();
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 1600,
          useNativeDriver: NATIVE_DRIVER,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: NATIVE_DRIVER,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [float]);

  return (
    <View style={styles.splash}>
      <StatusBar style="dark" />
      <Pressable
        style={styles.splashPress}
        onPress={() => go("cover")}
        accessibilityRole="button"
        accessibilityLabel="Открыть приложение"
      >
        <Animated.View
          style={{
            transform: [
              {
                translateY: float.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -8],
                }),
              },
            ],
          }}
        >
          <LogoBadge size={216} />
        </Animated.View>
      </Pressable>
    </View>
  );
}

export function CoverScreen() {
  const { go } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.cover}>
      <StatusBar style="light" />
      <ImageBackground source={COVER_IMAGE} style={styles.coverImage}>
        <LinearGradient
          colors={[
            "rgba(0,0,0,0.38)",
            "rgba(0,0,0,0.02)",
            "rgba(0,0,0,0.12)",
            "rgba(0,0,0,0.36)",
          ]}
          locations={[0, 0.32, 0.72, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={[styles.brandWrap, { paddingTop: insets.top + 18 }]}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandText}>Мировые{"\n"}полёты</Text>
          </View>
        </View>

        <View style={styles.pillWrap}>
          <Tap onPress={() => go("catalog")} style={styles.pill}>
            <Text style={styles.pillText}>Миша, полетели!</Text>
            <View style={styles.pillArrow}>
              <Icon
                name="arrowUp"
                size={18}
                color={C.white}
                strokeWidth={2.4}
              />
            </View>
          </Tap>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: C.sky },
  splashPress: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cover: { flex: 1, backgroundColor: C.black },
  coverImage: { flex: 1, width: "100%", height: "100%" },
  brandWrap: { alignItems: "center" },
  brandBadge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2.5,
    borderColor: C.navy,
    backgroundColor: "rgba(255,255,255,0.62)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  brandText: {
    color: C.navy,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    fontSize: 14,
    fontWeight: F.bold,
    lineHeight: 18,
    textAlign: "center",
  },
  pillWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "44%",
    alignItems: "center",
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: R.pill,
    paddingLeft: 24,
    paddingRight: 15,
    paddingVertical: 13,
    shadowColor: "#000000",
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  pillText: {
    color: "#15181d",
    fontSize: 17,
    fontWeight: F.semibold,
  },
  pillArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: C.blue,
    alignItems: "center",
    justifyContent: "center",
  },
});
