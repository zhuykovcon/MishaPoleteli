import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon, type IconName } from "./Icon";
import { Badge, Tap } from "./kit";
import { C, F, NAV_HEIGHT, R, navShadow } from "../theme";
import type { Screen } from "../types";

const NATIVE_DRIVER = Platform.OS !== "web";

const NAV_ITEMS: { screen: Screen; label: string; icon: IconName }[] = [
  { screen: "cover", label: "Главная", icon: "home" },
  { screen: "community", label: "Сообщество", icon: "chat" },
  { screen: "reels", label: "Ролики", icon: "play" },
  { screen: "catalog", label: "Туры", icon: "tours" },
  { screen: "profile", label: "Профиль", icon: "user" },
];

export function BottomNav() {
  const insets = useSafeAreaInsets();
  const { cur, go } = useApp();

  return (
    <View style={[styles.bnav, { bottom: insets.bottom + 8 }]}>
      {NAV_ITEMS.map((item) => {
        const active = cur === item.screen;
        return (
          <Tap
            key={item.screen}
            onPress={() => go(item.screen)}
            style={styles.navItem}
            accessibilityLabel={item.label}
          >
            <Icon
              name={item.icon}
              size={23}
              color={active ? C.navy : "#a3adbb"}
            />
            {active ? <View style={styles.navDot} /> : null}
          </Tap>
        );
      })}
    </View>
  );
}

export function Drawer() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const {
    drawer,
    setDrawer,
    cur,
    go,
    openChat,
    bookedTours,
    favTours,
    unreadChats,
  } = useApp();
  const anim = useRef(new Animated.Value(0)).current;
  const panelWidth = Math.min(330, width * 0.78);

  useEffect(() => {
    Animated.timing(anim, {
      toValue: drawer ? 1 : 0,
      duration: 280,
      useNativeDriver: NATIVE_DRIVER,
    }).start();
  }, [anim, drawer]);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-panelWidth - 20, 0],
  });

  const items: {
    screen: Screen;
    label: string;
    icon: IconName;
    badge?: number;
  }[] = [
    { screen: "cover", label: "Главная", icon: "home" },
    { screen: "catalog", label: "Туры", icon: "tours" },
    {
      screen: "trips",
      label: "Мои поездки",
      icon: "trips",
      badge: bookedTours.length,
    },
    {
      screen: "favorites",
      label: "Избранное",
      icon: "heart",
      badge: favTours.length,
    },
    {
      screen: "community",
      label: "Сообщество",
      icon: "chat",
      badge: unreadChats,
    },
    { screen: "reels", label: "Ролики", icon: "play" },
    { screen: "match", label: "Подбор тура с ИИ", icon: "tours" },
    { screen: "passport", label: "Паспорт полетевшего", icon: "passport" },
    { screen: "profile", label: "Профиль", icon: "user" },
    { screen: "settings", label: "Настройки", icon: "gear" },
  ];

  return (
    <>
      <Animated.View
        pointerEvents={drawer ? "auto" : "none"}
        style={[styles.overlay, { opacity: anim, zIndex: 64 }]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setDrawer(false)}
        />
      </Animated.View>
      <Animated.View
        pointerEvents={drawer ? "auto" : "none"}
        style={[
          styles.drawer,
          {
            width: panelWidth,
            height,
            paddingTop: insets.top + 14,
            paddingBottom: insets.bottom + 16,
            transform: [{ translateX }],
          },
        ]}
      >
        <View style={styles.drUser}>
          <View style={styles.drAva}>
            <Text style={{ fontSize: 26 }}>🕷️</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.drName}>Питер Паркер</Text>
            <Text style={styles.drLevel}>Уровень 7 · 360 баллов</Text>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 8 }}
        >
          {items.map((item) => (
            <Tap
              key={`${item.screen}-${item.label}`}
              onPress={() => go(item.screen)}
              style={[
                styles.drItem,
                cur === item.screen ? styles.drItemOn : null,
              ]}
            >
              <Icon name={item.icon} size={20} color={C.blue} />
              <Text style={styles.drItemText}>{item.label}</Text>
              {item.badge ? <Badge value={item.badge} /> : null}
            </Tap>
          ))}
          <Tap
            onPress={() => {
              setDrawer(false);
              openChat("care");
            }}
            style={styles.drItem}
          >
            <Icon name="help" size={20} color={C.blue} />
            <Text style={styles.drItemText}>Поддержка</Text>
          </Tap>
        </ScrollView>

        <Text style={styles.drFoot}>Миша, полетели! · версия 1.1</Text>
      </Animated.View>
    </>
  );
}

export function NotificationsSheet() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const {
    notifOpen,
    setNotifOpen,
    notifs,
    unread,
    markAllRead,
    openNotification,
  } = useApp();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: notifOpen ? 1 : 0,
      duration: 280,
      useNativeDriver: NATIVE_DRIVER,
    }).start();
  }, [anim, notifOpen]);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [height, 0],
  });

  return (
    <>
      <Animated.View
        pointerEvents={notifOpen ? "auto" : "none"}
        style={[styles.overlay, { opacity: anim, zIndex: 64 }]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setNotifOpen(false)}
        />
      </Animated.View>
      <Animated.View
        pointerEvents={notifOpen ? "auto" : "none"}
        style={[
          styles.sheet,
          {
            maxHeight: height * 0.78,
            paddingBottom: insets.bottom + 20,
            transform: [{ translateY }],
          },
        ]}
      >
        <View style={styles.grab} />
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Уведомления</Text>
          {unread > 0 ? (
            <Tap onPress={markAllRead} hitSlop={8}>
              <Text style={styles.seeAll}>Прочитать все</Text>
            </Tap>
          ) : null}
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          {notifs.map((notification) => (
            <Tap
              key={notification.id}
              onPress={() => openNotification(notification)}
              style={[
                styles.notif,
                !notification.read ? styles.notifUnread : null,
              ]}
            >
              <View style={styles.notifIcon}>
                <Text style={{ fontSize: 19 }}>{notification.ico}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.notifTitle}>{notification.title}</Text>
                <Text style={styles.notifText}>{notification.text}</Text>
                <Text style={styles.notifTime}>{notification.time}</Text>
              </View>
            </Tap>
          ))}
        </ScrollView>
      </Animated.View>
    </>
  );
}

export function Toast({
  message,
  visible,
  bottom,
}: {
  message: string;
  visible: boolean;
  bottom: number;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: visible ? 1 : 0,
      duration: 220,
      useNativeDriver: NATIVE_DRIVER,
    }).start();
  }, [anim, visible]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.toast,
        {
          bottom,
          opacity: anim,
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [8, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Text style={styles.toastText} numberOfLines={2}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bnav: {
    position: "absolute",
    left: 16,
    right: 16,
    height: NAV_HEIGHT,
    borderRadius: R.pill,
    backgroundColor: C.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 10,
    zIndex: 40,
    ...navShadow,
  },
  navItem: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
    minWidth: 48,
  },
  navDot: {
    position: "absolute",
    bottom: 0,
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: C.blue,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(14,22,38,0.45)",
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 66,
    backgroundColor: C.white,
    borderTopRightRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 30,
    shadowOffset: { width: 10, height: 0 },
    elevation: 20,
  },
  drUser: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 22,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  drAva: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#141a2e",
    alignItems: "center",
    justifyContent: "center",
  },
  drName: { color: C.navy, fontSize: 16, fontWeight: F.extrabold },
  drLevel: { color: C.grey, fontSize: 12, marginTop: 2 },
  drItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 22,
  },
  drItemOn: { backgroundColor: C.soft },
  drItemText: {
    color: "#2b3f5e",
    fontSize: 15,
    fontWeight: F.semibold,
    flexShrink: 1,
  },
  drFoot: {
    marginTop: "auto",
    paddingHorizontal: 22,
    paddingTop: 10,
    color: C.muted,
    fontSize: 11.5,
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 66,
    backgroundColor: C.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 10,
  },
  grab: {
    width: 42,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#d8e0ea",
    alignSelf: "center",
    marginBottom: 10,
  },
  sheetHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  sheetTitle: { color: C.navy, fontSize: 19, fontWeight: F.extrabold },
  seeAll: { color: C.blue, fontSize: 13, fontWeight: F.semibold },
  notif: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  notifUnread: { backgroundColor: "#f3f8ff" },
  notifIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: C.card,
    alignItems: "center",
    justifyContent: "center",
  },
  notifTitle: { color: C.ink, fontSize: 14, fontWeight: F.bold },
  notifText: {
    color: C.grey,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  notifTime: { color: C.muted, fontSize: 11, marginTop: 4 },
  toast: {
    position: "absolute",
    left: 30,
    right: 30,
    zIndex: 70,
    backgroundColor: "rgba(22,34,56,0.93)",
    borderRadius: R.pill,
    paddingVertical: 11,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  toastText: {
    color: C.white,
    fontSize: 13,
    fontWeight: F.medium,
    textAlign: "center",
  },
});
