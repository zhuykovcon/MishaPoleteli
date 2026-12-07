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
import { TourCard } from "../components/TourCard";
import { Chip, EmptyState, SearchBar, SectionHead, Tap, TopBar } from "../components/kit";
import { Icon } from "../components/Icon";
import { REELS, TOURS, type Tour } from "../data/tours";
import { C, F, NAV_SPACE } from "../theme";

const CHIPS = [
  "Все",
  "Популярные",
  "Для пар",
  "Для фоточек",
  "Евротуры",
  "Для соло",
];

export function CatalogScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    go,
    openReels,
    chip,
    setChip,
    q,
    setQ,
    setDrawer,
    setNotifOpen,
    unread,
  } = useApp();

  const matches = (t: Tour) => {
    const needle = q.trim().toLowerCase();
    const okQ =
      !needle || `${t.name} ${t.route}`.toLowerCase().includes(needle);
    const filter = CHIPS[chip] ?? "Все";
    return okQ && (filter === "Все" || t.tags.includes(filter));
  };

  const featured = TOURS.filter((t) => t.featured && matches(t));
  const recs = TOURS.filter((t) => !t.featured && matches(t));
  const smallWidth = (width - 40 - 12) / 2;

  return (
    <View style={styles.screen}>
      <TopBar
        title="Туры"
        top={insets.top + 8}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SearchBar
          value={q}
          onChangeText={setQ}
          placeholder="Куда полетим?"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CHIPS.map((label, index) => (
            <Chip
              key={label}
              label={label}
              active={chip === index}
              onPress={() => setChip(index)}
            />
          ))}
        </ScrollView>

        <Tap onPress={() => go("match")} style={styles.aiWrap}>
          <LinearGradient
            colors={[C.navy, "#3d6fb5"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.aiBanner}
          >
            <Text style={styles.spark}>✨</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.aiTitle}>Подобрать тур с ИИ</Text>
              <Text style={styles.aiSub}>
                Расскажите об интересах, бюджете и датах
              </Text>
            </View>
            <Icon
              name="chev"
              size={18}
              color="rgba(255,255,255,0.8)"
              strokeWidth={2}
            />
          </LinearGradient>
        </Tap>

        {featured.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={316}
            snapToAlignment="start"
            contentContainerStyle={styles.cardsRow}
          >
            {featured.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </ScrollView>
        ) : null}

        {featured.length === 0 && recs.length === 0 ? (
          <EmptyState>
            Ничего не нашли 🤔{"\n"}Попробуйте другой запрос или фильтр
          </EmptyState>
        ) : null}

        <SectionHead
          title="Ролики"
          action="Смотреть"
          onAction={() => openReels(0)}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.reelsRow}
        >
          {REELS.map((reel, index) => (
            <Tap
              key={reel.id}
              onPress={() => openReels(index)}
              accessibilityLabel={`Ролик ${reel.title}`}
              style={styles.reelThumbWrap}
            >
              <ImageBackground
                source={reel.poster}
                style={styles.reelThumb}
                imageStyle={{ borderRadius: 18 }}
              >
                <LinearGradient
                  colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.68)"]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.reelPlay}>
                  <Icon name="play" size={12} color={C.white} strokeWidth={2} />
                </View>
                <Text style={styles.reelTitle} numberOfLines={3}>
                  {reel.title}
                </Text>
              </ImageBackground>
            </Tap>
          ))}
        </ScrollView>

        <SectionHead
          title="Рекомендации"
          action="Посмотреть все"
          onAction={() => go("all")}
        />
        <View style={styles.recGrid}>
          {(recs.length ? recs : TOURS.filter((t) => !t.featured)).map(
            (tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                small
                width={smallWidth}
              />
            ),
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  scroll: { flex: 1 },
  chipsRow: {
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 6,
  },
  aiWrap: { marginHorizontal: 18, marginTop: 14, marginBottom: 4 },
  aiBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: C.navy,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  spark: { fontSize: 26 },
  aiTitle: { color: C.white, fontSize: 15, fontWeight: F.bold },
  aiSub: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    marginTop: 2,
  },
  cardsRow: {
    gap: 14,
    paddingLeft: 20,
    paddingRight: 8,
    paddingTop: 8,
    paddingBottom: 4,
  },
  reelsRow: {
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 4,
  },
  reelThumbWrap: { width: 96 },
  reelThumb: {
    width: 96,
    height: 150,
    borderRadius: 18,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 8,
  },
  reelPlay: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.32)",
    borderRadius: 9,
    padding: 3,
  },
  reelTitle: {
    color: C.white,
    fontSize: 11,
    fontWeight: F.bold,
    lineHeight: 14,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowRadius: 6,
  },
  recGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 20,
  },
});
