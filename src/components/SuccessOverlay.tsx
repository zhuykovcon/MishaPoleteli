import React, { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { C, F } from "../theme";
import { Icon } from "./Icon";

const NATIVE_DRIVER = Platform.OS !== "web";

export function SuccessOverlay({ text }: { text: string }) {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: NATIVE_DRIVER,
        friction: 6,
        tension: 90,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: NATIVE_DRIVER,
      }),
    ]).start();
  }, [opacity, scale]);

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <Animated.View style={{ transform: [{ scale }], alignItems: "center" }}>
        <View style={styles.icon}>
          <Icon name="send" size={42} color={C.white} />
        </View>
        <Text style={styles.title}>Готово!</Text>
        <Text style={styles.text}>{text}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.97)",
    zIndex: 80,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  icon: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: C.blue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    shadowColor: C.blue,
    shadowOpacity: 0.45,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 16 },
    elevation: 10,
  },
  title: {
    color: C.navy,
    fontSize: 22,
    fontWeight: F.extrabold,
  },
  text: {
    color: C.grey,
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 10,
  },
});
