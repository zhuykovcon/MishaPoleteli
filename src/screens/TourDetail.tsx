import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import { Counter, PrimaryButton, Tap } from "../components/kit";
import { tourTotal } from "../data/tours";
import { C, F, R } from "../theme";

export function TourScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const {
    tour,
    back,
    openChat,
    p,
    changeP,
    favs,
    toggleFav,
    go,
    trips,
    hero,
    setHero,
  } = useApp();
  const heroHeight = Math.max(340, height * 0.56);
  const gridWidth = (width - 40 - 12) / 2;

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          paddingBottom: 118 + insets.bottom,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: heroHeight }}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width,
              );
              setHero(index);
            }}
            style={{ flex: 1 }}
          >
            {tour.slides.map((slide) => (
              <ImageBackground
                key={slide.alt + String(slide.src)}
                source={slide.src}
                style={{ width, height: heroHeight }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          <LinearGradient
            colors={["rgba(0,0,0,0.34)", "rgba(0,0,0,0)"]}
            style={styles.heroTopShade}
            pointerEvents="none"
          />

          <Tap
            onPress={() => back("catalog")}
            style={[styles.heroBtn, { top: insets.top + 8, left: 14 }]}
            accessibilityLabel="Назад"
          >
            <Icon name="back" size={19} color={C.navy} />
          </Tap>

          <Tap
            onPress={() => toggleFav(tour.id)}
            style={[
              styles.heroBtn,
              styles.heroFav,
              { top: insets.top + 8, right: 14 },
            ]}
            accessibilityLabel="В избранное"
          >
            <Icon
              name="heart"
              size={19}
              color={C.danger}
              strokeWidth={2}
              filled={!!favs[tour.id]}
            />
          </Tap>

          {tour.slides.length > 1 ? (
            <View style={styles.heroDots}>
              {tour.slides.map((slide, index) => (
                <View
                  key={`${slide.alt}-${index}`}
                  style={[
                    styles.heroDot,
                    hero === index ? styles.heroDotOn : null,
                  ]}
                />
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{tour.name.toUpperCase()}</Text>
          <Text style={styles.sub}>{tour.sub}</Text>
          <Text style={styles.route}>{tour.route}</Text>
          <Text style={styles.route}>{tour.date}</Text>
          <Text style={styles.note}>{tour.note}</Text>

          <View style={styles.controls}>
            <Counter
              value={p}
              onDec={() => changeP(-1)}
              onInc={() => changeP(1)}
            />
            <View style={styles.duration}>
              <Icon name="clock" size={18} color={C.grey} />
              <Text style={styles.durationText}>{tour.days} дней</Text>
            </View>
          </View>

          <Text style={styles.desc}>{tour.desc}</Text>
          <Text style={styles.h2}>Наша программа</Text>

          <View style={styles.progGrid}>
            {tour.program.slice(0, 2).map((step) => (
              <ImageBackground
                key={step.title}
                source={step.src}
                style={[styles.progImage, { width: gridWidth }]}
                imageStyle={{ borderRadius: 20 }}
              >
                <LinearGradient
                  colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.62)"]}
                  style={StyleSheet.absoluteFill}
                />
                <Text style={styles.progImageText} numberOfLines={2}>
                  {step.title}
                </Text>
              </ImageBackground>
            ))}
          </View>

          <View style={styles.progList}>
            {tour.program.map((step) => (
              <View key={step.title} style={styles.progStep}>
                <Text style={styles.progStepTitle}>{step.title}</Text>
                <Text style={styles.progStepText}>{step.text}</Text>
              </View>
            ))}
          </View>

          <Tap
            onPress={() => openChat("care")}
            style={styles.askButton}
            accessibilityLabel="Задать вопрос менеджеру"
          >
            <Text style={styles.askText}>Задать вопрос менеджеру</Text>
            <Icon
              name="arrowRight"
              size={16}
              color={C.navy}
              strokeWidth={2.2}
            />
          </Tap>
        </View>
      </ScrollView>

      <View
        style={[
          styles.priceBar,
          { paddingBottom: insets.bottom + 14 },
        ]}
      >
        <View>
          <Text style={styles.priceLabel}>Итого</Text>
          <Text style={styles.priceSum}>{tourTotal(tour, p)}</Text>
        </View>
        <PrimaryButton
          title={trips[tour.id] ? "Изменить бронь" : "Забронировать"}
          onPress={() => go("booking")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  scroll: { flex: 1 },
  heroTopShade: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 130,
  },
  heroBtn: {
    position: "absolute",
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroFav: { backgroundColor: "rgba(255,255,255,0.9)" },
  heroDots: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 14,
    flexDirection: "row",
    gap: 6,
    justifyContent: "center",
  },
  heroDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  heroDotOn: { width: 18, backgroundColor: C.white },
  body: { paddingHorizontal: 20, paddingTop: 20, alignItems: "center" },
  title: {
    color: C.navy,
    fontSize: 34,
    fontWeight: F.extrabold,
    letterSpacing: 1.5,
    textAlign: "center",
  },
  sub: {
    color: "#2b3f5e",
    fontSize: 16,
    fontWeight: F.medium,
    marginTop: 4,
    textAlign: "center",
  },
  route: {
    color: C.grey,
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
  },
  note: {
    color: C.muted,
    fontSize: 12.5,
    marginTop: 6,
    textAlign: "center",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "stretch",
    marginTop: 20,
    paddingHorizontal: 16,
  },
  duration: { flexDirection: "row", alignItems: "center", gap: 8 },
  durationText: {
    color: C.grey,
    fontSize: 14,
    fontWeight: F.semibold,
  },
  desc: {
    alignSelf: "stretch",
    color: C.body,
    fontSize: 14.5,
    lineHeight: 24,
    marginTop: 20,
  },
  h2: {
    alignSelf: "flex-start",
    color: C.navy,
    fontSize: 19,
    fontWeight: F.extrabold,
    marginTop: 26,
    marginBottom: 14,
  },
  progGrid: {
    flexDirection: "row",
    gap: 12,
    alignSelf: "stretch",
  },
  progImage: {
    height: 150,
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 10,
  },
  progImageText: {
    color: C.white,
    fontSize: 12.5,
    fontWeight: F.semibold,
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowRadius: 8,
  },
  progList: { alignSelf: "stretch", gap: 10, marginTop: 14 },
  progStep: {
    backgroundColor: C.soft,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  progStepTitle: {
    color: C.navy,
    fontSize: 14,
    fontWeight: F.bold,
  },
  progStepText: {
    color: C.textSoft,
    fontSize: 13,
    lineHeight: 19.5,
    marginTop: 2,
  },
  askButton: {
    marginTop: 20,
    backgroundColor: "#edf1f6",
    borderRadius: R.pill,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  askText: { color: C.navy, fontSize: 14.5, fontWeight: F.bold },
  priceBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: C.white,
    paddingTop: 12,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    shadowColor: "#142850",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: -6 },
    elevation: 12,
  },
  priceLabel: { color: C.grey, fontSize: 12, fontWeight: F.semibold },
  priceSum: {
    color: C.navy,
    fontSize: 24,
    fontWeight: F.extrabold,
  },
});
