import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import { TourCard } from "../components/TourCard";
import { EmptyState, Tap, TopBar } from "../components/kit";
import { plural, tourTotal } from "../data/tours";
import { C, F, NAV_SPACE } from "../theme";

export function TripsScreen() {
  const insets = useSafeAreaInsets();
  const {
    bookedTours,
    trips,
    openTour,
    cancelTrip,
    go,
    setDrawer,
    setNotifOpen,
    unread,
  } = useApp();

  return (
    <View style={styles.screen}>
      <TopBar
        title="Мои поездки"
        top={insets.top + 8}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {bookedTours.length === 0 ? (
          <EmptyState
            action="Выбрать тур"
            onAction={() => go("catalog")}
          >
            У вас пока нет поездок.{"\n"}Самое время выбрать следующую.
          </EmptyState>
        ) : null}

        {bookedTours.map((tour) => {
          const people = trips[tour.id] ?? 1;
          return (
            <View key={tour.id}>
              <Tap
                onPress={() => openTour(tour.id)}
                style={styles.tripCard}
                accessibilityLabel={`Поездка ${tour.name}`}
              >
                <Image source={tour.img} style={styles.tripImage} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.tripName}>
                    {tour.name.toUpperCase()}
                  </Text>
                  <Text style={styles.tripDates}>
                    {tour.date}, {tour.days} дней
                  </Text>
                </View>
                <View style={styles.tripCheck}>
                  <Icon
                    name="check"
                    size={14}
                    color={C.white}
                    strokeWidth={3}
                  />
                </View>
                <Text style={styles.tripPax}>
                  {people} {plural(people)} · {tourTotal(tour, people)}
                </Text>
              </Tap>
              <Tap
                onPress={() => cancelTrip(tour.id)}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelText}>Отменить бронь</Text>
              </Tap>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

export function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    favTours,
    go,
    setDrawer,
    setNotifOpen,
    unread,
  } = useApp();
  const smallWidth = (width - 40 - 12) / 2;

  return (
    <View style={styles.screen}>
      <TopBar
        title="Избранное"
        top={insets.top + 8}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {favTours.length === 0 ? (
          <EmptyState
            action="Смотреть туры"
            onAction={() => go("catalog")}
          >
            Здесь появятся туры, которые вы отметите ♥
          </EmptyState>
        ) : (
          <View style={styles.grid}>
            {favTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                small
                width={smallWidth}
              />
            ))}
          </View>
        )}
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
  tripCard: {
    marginTop: 10,
    marginHorizontal: 20,
    backgroundColor: C.card,
    borderRadius: 24,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },
  tripImage: { width: 86, height: 86, borderRadius: 18 },
  tripName: {
    color: C.navy,
    fontSize: 18,
    fontWeight: F.extrabold,
    letterSpacing: 0.4,
    paddingTop: 2,
  },
  tripDates: { color: C.textSoft, fontSize: 12.5, marginTop: 4 },
  tripCheck: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: C.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  tripPax: {
    position: "absolute",
    left: 116,
    bottom: 16,
    color: C.textSoft,
    fontSize: 13,
    fontWeight: F.semibold,
  },
  cancelBtn: {
    alignSelf: "flex-start",
    marginTop: 10,
    marginHorizontal: 20,
  },
  cancelText: { color: C.danger, fontSize: 13, fontWeight: F.semibold },
});
