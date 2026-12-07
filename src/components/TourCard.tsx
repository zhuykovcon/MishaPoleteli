import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useApp } from "../AppContext";
import { Icon } from "./Icon";
import { Tap } from "./kit";
import { priceLabel, type Tour } from "../data/tours";
import { C, F, R } from "../theme";

export function TourCard({
  tour,
  small,
  width,
  style,
}: {
  tour: Tour;
  small?: boolean;
  width?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { openTour, favs, toggleFav } = useApp();
  const { width: winW } = useWindowDimensions();
  const cardWidth = width ?? (small ? (winW - 40 - 12) / 2 : 302);
  const cardHeight = small ? 172 : 212;

  return (
    <View
      style={[
        styles.card,
        {
          width: cardWidth,
          height: cardHeight,
          borderRadius: small ? 22 : R.card,
        },
        style,
      ]}
    >
      <Tap
        onPress={() => openTour(tour.id)}
        accessibilityLabel={`Тур ${tour.name}`}
        style={StyleSheet.absoluteFill}
      >
        <ImageBackground
          source={tour.img}
          style={[StyleSheet.absoluteFill, styles.fillImage]}
          imageStyle={{
            borderRadius: small ? 22 : R.card,
          }}
        />
        <LinearGradient
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,0)", "rgba(0,0,0,0.55)"]}
          locations={[0, 0.35, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={[
            styles.datePill,
            small ? { paddingVertical: 5, paddingHorizontal: 10 } : null,
          ]}
        >
          <Text
            style={[
              styles.dateText,
              small ? { fontSize: 10.5 } : null,
            ]}
          >
            {tour.date}
          </Text>
        </View>

        <View style={styles.nameWrap}>
          <Text
            style={[styles.name, small ? { fontSize: 19 } : null]}
            numberOfLines={1}
          >
            {tour.name.toUpperCase()}
          </Text>
          <Text style={[styles.price, small ? { fontSize: 13 } : null]}>
            {priceLabel(tour)}
          </Text>
        </View>
      </Tap>

      <Tap
        onPress={() => toggleFav(tour.id)}
        accessibilityLabel="В избранное"
        style={styles.heart}
        hitSlop={8}
      >
        <Icon
          name="heart"
          size={19}
          color={C.white}
          strokeWidth={2}
          filled={!!favs[tour.id]}
        />
      </Tap>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    backgroundColor: "#dde4ee",
    justifyContent: "flex-end",
  },
  fillImage: { width: "100%", height: "100%" },
  datePill: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: R.pill,
    paddingVertical: 7,
    paddingHorizontal: 13,
  },
  dateText: {
    color: C.navy,
    fontSize: 11.5,
    fontWeight: F.bold,
  },
  nameWrap: {
    position: "absolute",
    left: 16,
    right: 56,
    bottom: 16,
  },
  name: {
    color: C.white,
    fontSize: 25,
    fontWeight: F.extrabold,
    letterSpacing: 0.6,
  },
  price: {
    color: C.white,
    fontSize: 15,
    fontWeight: F.semibold,
    marginTop: 2,
    opacity: 0.95,
  },
  heart: {
    position: "absolute",
    right: 12,
    bottom: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.28)",
    alignItems: "center",
    justifyContent: "center",
  },
});
