import { StatusBar } from "expo-status-bar";
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Animated,
  BackHandler,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppContext, type AppContextValue, type Settings } from "./AppContext";
import {
  BottomNav,
  Drawer,
  NotificationsSheet,
  Toast,
} from "./components/Chrome";
import { SuccessOverlay } from "./components/SuccessOverlay";
import { CHATS, INITIAL_NOTIFICATIONS, seedMessages } from "./data/community";
import {
  TOURS,
  plural,
  tourTotal,
} from "./data/tours";
import { lightTap, successTap, warningTap } from "./lib/feedback";
import { STORAGE_KEYS, usePersistedState } from "./lib/storage";
import {
  NAV_SCREENS,
  type AppNotification,
  type Message,
  type Screen,
} from "./types";
import { C, NAV_HEIGHT } from "./theme";
import { AllToursScreen } from "./screens/AllTours";
import { BookingScreen } from "./screens/Booking";
import { CatalogScreen } from "./screens/Catalog";
import { ChatScreen, CommunityScreen } from "./screens/Community";
import { MatchScreen } from "./screens/Match";
import { PassportScreen, ProfileScreen, SettingsScreen } from "./screens/Profile";
import { ReelsScreen } from "./screens/Reels";
import { TourScreen } from "./screens/TourDetail";
import { FavoritesScreen, TripsScreen } from "./screens/TripsFavorites";
import { CoverScreen, SplashScreen } from "./screens/Welcome";

const NATIVE_DRIVER = Platform.OS !== "web";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const now = () =>
  new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });

function ScreenFade({ children }: { children: ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 260,
      useNativeDriver: NATIVE_DRIVER,
    }).start();
  }, [opacity]);

  return <Animated.View style={{ flex: 1, opacity }}>{children}</Animated.View>;
}

function renderScreen(screen: Screen) {
  switch (screen) {
    case "splash":
      return <SplashScreen />;
    case "cover":
      return <CoverScreen />;
    case "catalog":
      return <CatalogScreen />;
    case "all":
      return <AllToursScreen />;
    case "tour":
      return <TourScreen />;
    case "booking":
      return <BookingScreen />;
    case "trips":
      return <TripsScreen />;
    case "community":
      return <CommunityScreen />;
    case "chat":
      return <ChatScreen />;
    case "profile":
      return <ProfileScreen />;
    case "favorites":
      return <FavoritesScreen />;
    case "settings":
      return <SettingsScreen />;
    case "passport":
      return <PassportScreen />;
    case "reels":
      return <ReelsScreen />;
    case "match":
      return <MatchScreen />;
    default:
      return <CatalogScreen />;
  }
}

export function MishaApp() {
  const insets = useSafeAreaInsets();

  const [cur, setCur] = useState<Screen>("splash");
  const [hist, setHist] = useState<Screen[]>([]);
  const [tourId, setTourId] = useState("brazil");
  const [p, setP] = useState(2);
  const [toastMsg, setToastMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const [chip, setChip] = useState(0);
  const [q, setQ] = useState("");
  const [hero, setHero] = useState(0);
  const [openPax, setOpenPax] = useState<Record<number, boolean>>({ 1: true });
  const [mine, setMine] = useState(true);
  const [cq, setCq] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [chatId, setChatId] = useState("care");
  const [draft, setDraft] = useState("");
  const [reelPaused, setReelPaused] = useState(false);
  const [reelsStart, setReelsStart] = useState(0);

  const [favs, setFavs] = usePersistedState<Record<string, boolean>>(
    STORAGE_KEYS.favorites,
    {},
  );
  const [trips, setTrips] = usePersistedState<Record<string, number>>(
    STORAGE_KEYS.trips,
    { brazil: 2 },
  );
  const [msgs, setMsgs] = usePersistedState<Record<string, Message[]>>(
    STORAGE_KEYS.messages,
    seedMessages,
  );
  const [settings, setSettings] = usePersistedState<Settings>(
    STORAGE_KEYS.settings,
    { push: true, mail: false, geo: true, dark: false },
  );
  const [reelLikes, setReelLikes] = usePersistedState<Record<string, boolean>>(
    STORAGE_KEYS.reelLikes,
    {},
  );
  const [notifs, setNotifs] = usePersistedState<AppNotification[]>(
    STORAGE_KEYS.notifications,
    INITIAL_NOTIFICATIONS,
  );

  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const tour = TOURS.find((item) => item.id === tourId) ?? TOURS[0]!;
  const chat = CHATS.find((item) => item.id === chatId) ?? CHATS[0]!;
  const bookedTours = TOURS.filter((item) => trips[item.id]);
  const favTours = TOURS.filter((item) => favs[item.id]);
  const unread = notifs.filter((item) => !item.read).length;
  const unreadChats = 1;

  useEffect(() => {
    if (cur !== "splash") return;
    const timer = setTimeout(() => setCur("cover"), 2400);
    return () => clearTimeout(timer);
  }, [cur]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (message: string) => {
    setToastMsg(message);
    setToastOn(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastOn(false), 2200);
  };

  const go = (screen: Screen) => {
    setDrawer(false);
    setNotifOpen(false);
    if (screen === cur) return;
    setHist((prev) => [...prev, cur]);
    setCur(screen);
  };

  const back = (fallback: Screen) => {
    setDrawer(false);
    setNotifOpen(false);
    const next = [...hist];
    const previous = next.pop();
    setHist(next);
    setCur(previous && previous !== "splash" ? previous : fallback);
  };

  const openTour = (id: string, _source = "catalog") => {
    setTourId(id);
    setP(clamp(trips[id] ?? 2, 1, 9));
    setHero(0);
    go("tour");
  };

  const openChat = (id: string) => {
    setChatId(id);
    go("chat");
  };

  const changeP = (delta: number) => {
    setP((prev) => clamp(prev + delta, 1, 9));
  };

  const togglePax = (index: number) => {
    setOpenPax((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleFav = (id: string) => {
    const on = !favs[id];
    setFavs({ ...favs, [id]: on });
    lightTap();
    showToast(on ? "Добавлено в избранное ♥" : "Убрано из избранного");
  };

  const confirmBook = (kind: string) => {
    setTrips({ ...trips, [tour.id]: p });
    setDone(
      `${kind}. Тур «${tour.name}», ждём вас ${tour.start}!`,
    );
    setNotifs((prev) => [
      {
        id: Date.now(),
        ico: "✅",
        title: `Бронь подтверждена: ${tour.name}`,
        text: `${p} ${plural(p)}, ${tourTotal(tour, p)}`,
        time: "сейчас",
        read: false,
        to: { kind: "trips" },
      },
      ...prev,
    ]);
    successTap();
    setTimeout(() => {
      setDone(null);
      go("trips");
    }, 1700);
  };

  const cancelTrip = (id: string) => {
    const target = TOURS.find((item) => item.id === id);
    setTrips((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    warningTap();
    showToast(`Бронь «${target?.name ?? "Тур"}» отменена`);
  };

  const sendMsg = () => {
    const text = draft.trim();
    if (!text) return;
    const target = chatId;
    setMsgs((prev) => ({
      ...prev,
      [target]: [
        ...(prev[target] ?? []),
        { me: true, text, time: now() },
      ],
    }));
    setDraft("");
    lightTap();
    setTimeout(() => {
      setMsgs((prev) => ({
        ...prev,
        [target]: [
          ...(prev[target] ?? []),
          {
            me: false,
            text:
              target === "care"
                ? "Спасибо, передала команде — ответим в течение часа 🙌"
                : "👍",
            time: now(),
          },
        ],
      }));
    }, 1200);
  };

  const markedRead = (notification: AppNotification) =>
    notifs.map((item) =>
      item.id === notification.id ? { ...item, read: true } : item,
    );

  const openNotification = (notification: AppNotification) => {
    setNotifs(markedRead(notification));
    setNotifOpen(false);
    if (notification.to.kind === "tour") {
      openTour(notification.to.id, "notification");
    } else if (notification.to.kind === "chat") {
      openChat(notification.to.id);
    } else {
      go("trips");
    }
  };

  const markAllRead = () => {
    setNotifs((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const setSetting = (key: keyof Settings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    lightTap();
  };

  const toggleReelLike = (id: string) => {
    setReelLikes((prev) => ({ ...prev, [id]: !prev[id] }));
    lightTap();
  };

  const openReels = (index: number) => {
    setReelsStart(index);
    setReelPaused(false);
    go("reels");
  };

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (drawer) {
        setDrawer(false);
        return true;
      }
      if (notifOpen) {
        setNotifOpen(false);
        return true;
      }
      if (cur === "splash") return true;
      if (cur === "cover") return false;
      if (cur === "chat") {
        back("community");
        return true;
      }
      if (cur === "booking") {
        back("tour");
        return true;
      }
      if (cur === "reels") {
        back("catalog");
        return true;
      }
      back("catalog");
      return true;
    });
    return () => sub.remove();
  }, [cur, drawer, hist, notifOpen]);

  const contextValue = useMemo<AppContextValue>(
    () => ({
      cur,
      go,
      back,
      tour,
      openTour,
      p,
      changeP,
      favs,
      toggleFav,
      favTours,
      chip,
      setChip,
      q,
      setQ,
      hero,
      setHero,
      openPax,
      togglePax,
      mine,
      setMine,
      cq,
      setCq,
      trips,
      bookedTours,
      cancelTrip,
      confirmBook,
      drawer,
      setDrawer,
      notifOpen,
      setNotifOpen,
      notifs,
      unread,
      markAllRead,
      openNotification,
      chat,
      chatId,
      openChat,
      msgs,
      draft,
      setDraft,
      sendMsg,
      unreadChats,
      settings,
      setSetting,
      reelLikes,
      toggleReelLike,
      reelPaused,
      setReelPaused,
      reelsStart,
      openReels,
      toast: showToast,
    }),
    [
      cur,
      back,
      go,
      tour,
      openTour,
      p,
      changeP,
      favs,
      toggleFav,
      favTours,
      chip,
      q,
      hero,
      openPax,
      togglePax,
      mine,
      cq,
      trips,
      bookedTours,
      cancelTrip,
      confirmBook,
      drawer,
      notifOpen,
      notifs,
      unread,
      markAllRead,
      openNotification,
      chat,
      chatId,
      openChat,
      msgs,
      draft,
      sendMsg,
      unreadChats,
      settings,
      setSetting,
      reelLikes,
      toggleReelLike,
      reelPaused,
      reelsStart,
      openReels,
    ],
  );

  const isFullDark = cur === "cover" || cur === "reels";
  const navVisible = NAV_SCREENS.includes(cur);

  return (
    <AppContext.Provider value={contextValue}>
      <View style={styles.root}>
        <StatusBar style={isFullDark ? "light" : "dark"} />
        <ScreenFade key={cur}>{renderScreen(cur)}</ScreenFade>
        {navVisible ? <BottomNav /> : null}
        <Drawer />
        <NotificationsSheet />
        <Toast
          message={toastMsg}
          visible={toastOn}
          bottom={
            insets.bottom + (navVisible ? NAV_HEIGHT + 24 : 28)
          }
        />
        {done ? <SuccessOverlay text={done} /> : null}
      </View>
    </AppContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.white },
});
