import React from "react";
import { ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { TourCard } from "../components/TourCard";
import { TopBar } from "../components/kit";
import { TOURS } from "../data/tours";
import { C, NAV_SPACE } from "../theme";

export function AllToursScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { back, setNotifOpen, unread } = useApp();
  const smallWidth = (width - 40 - 12) / 2;

  return (
    <View style={styles.screen}>
      <TopBar
        title="Все туры"
        top={insets.top + 8}
        mode="back"
        onBack={() => back("catalog")}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: NAV_SPACE + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {TOURS.map((tour) => (
          <TourCard
            key={tour.id}
            tour={tour}
            small
            width={smallWidth}
          />
        ))}
        <View style={{ width: "100%", height: 1 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
});
