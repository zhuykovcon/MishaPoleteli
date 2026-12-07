import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ListRenderItemInfo,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import { Tap } from "../components/kit";
import { REELS, type Reel } from "../data/tours";
import { C, F } from "../theme";

const NATIVE_DRIVER = Platform.OS !== "web";

function ReelSlide({
  reel,
  height,
  active,
  paused,
  onTogglePause,
}: {
  reel: Reel;
  height: number;
  active: boolean;
  paused: boolean;
  onTogglePause: () => void;
}) {
  const insets = useSafeAreaInsets();
  const {
    reelLikes,
    toggleReelLike,
    toast,
    openTour,
  } = useApp();
  const scale = useRef(new Animated.Value(1)).current;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active || paused) {
      scale.stopAnimation();
      progress.stopAnimation();
      return;
    }
    scale.setValue(1);
    progress.setValue(0);

    const kenBurns = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.18,
          duration: 9000,
          useNativeDriver: NATIVE_DRIVER,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 9000,
          useNativeDriver: NATIVE_DRIVER,
        }),
      ]),
    );
    const progressAnimation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 9000,
        useNativeDriver: false,
      }),
    );
    kenBurns.start();
    progressAnimation.start();
    return () => {
      kenBurns.stop();
      progressAnimation.stop();
    };
  }, [active, paused, progress, scale]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const liked = !!reelLikes[reel.id];

  return (
    <View style={{ height, width: "100%" }}>
      {/* Горизонтальные фото на портретном экране не влезают целиком.
          Размытый фон заполняет экран, а само фото показывается полностью. */}
      <View style={StyleSheet.absoluteFill}>
        <Image
          source={reel.poster}
          style={[StyleSheet.absoluteFill, styles.fullImage]}
          resizeMode="cover"
          blurRadius={24}
        />
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(0,0,0,0.3)" },
          ]}
        />
        <Animated.Image
          source={reel.poster}
          style={[
            StyleSheet.absoluteFill,
            styles.fullImage,
            { transform: [{ scale }] },
          ]}
          resizeMode="contain"
        />
      </View>
      <LinearGradient
        colors={[
          "rgba(0,0,0,0.42)",
          "rgba(0,0,0,0)",
          "rgba(0,0,0,0)",
          "rgba(0,0,0,0.78)",
        ]}
        locations={[0, 0.25, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.progress, { top: insets.top + 4 }]}>
        <Animated.View style={[styles.progressFill, { width }]} />
      </View>

      <Pressable
        onPress={onTogglePause}
        style={StyleSheet.absoluteFill}
        accessibilityRole="button"
        accessibilityLabel={paused ? "Воспроизвести" : "Пауза"}
      />

      {paused ? (
        <View style={styles.pausedIcon}>
          <Icon name="play" size={30} color={C.white} strokeWidth={2} />
        </View>
      ) : null}

      <View
        style={[
          styles.info,
          { bottom: insets.bottom + 104 },
        ]}
      >
        <View style={styles.kindPill}>
          <Text style={styles.kindText}>{reel.kind}</Text>
        </View>
        <Text style={styles.title}>{reel.title}</Text>
        <Text style={styles.caption}>{reel.caption}</Text>
        {reel.tourId ? (
          <Tap
            onPress={() => openTour(reel.tourId!, "reel")}
            style={styles.cta}
          >
            <Text style={styles.ctaText}>Смотреть тур →</Text>
          </Tap>
        ) : null}
      </View>

      <View style={[styles.side, { bottom: insets.bottom + 116 }]}>
        <Tap
          onPress={() => toggleReelLike(reel.id)}
          style={styles.sideBtn}
          accessibilityLabel="Нравится"
        >
          <Icon
            name="heart"
            size={30}
            color={liked ? "#ff4d6d" : C.white}
            strokeWidth={2}
            filled={liked}
          />
          <Text style={styles.sideText}>{liked ? "Нравится" : "Лайк"}</Text>
        </Tap>
        <Tap
          onPress={() => toast("Ссылка на ролик скопирована")}
          style={styles.sideBtn}
          accessibilityLabel="Поделиться"
        >
          <Icon name="share" size={30} color={C.white} strokeWidth={2} />
          <Text style={styles.sideText}>Поделиться</Text>
        </Tap>
      </View>
    </View>
  );
}

export function ReelsScreen() {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const {
    reelsStart,
    back,
    reelPaused,
    setReelPaused,
  } = useApp();
  const listRef = useRef<FlatList<Reel>>(null);
  const [index, setIndex] = useState(reelsStart);
  // Важно: высота слайда должна быть равна реальной высоте самого FlatList,
  // а не окна. Иначе pagination расходится по высоте окна, слайды — по своей,
  // и к концу списка между ними появляется полоса следующего ролика.
  const [slideHeight, setSlideHeight] = useState(windowHeight);

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToOffset({
        offset: reelsStart * slideHeight,
        animated: false,
      });
    }, 60);
    return () => clearTimeout(timer);
  }, [slideHeight, reelsStart]);

  return (
    <View style={styles.screen}>
      <FlatList
        ref={listRef}
        data={REELS}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        onLayout={(event) => {
          const nextHeight = event.nativeEvent.layout.height;
          if (nextHeight > 0 && Math.abs(nextHeight - slideHeight) > 0.5) {
            setSlideHeight(nextHeight);
          }
        }}
        getItemLayout={(_, i) => ({
          length: slideHeight,
          offset: slideHeight * i,
          index: i,
        })}
        onMomentumScrollEnd={(event) => {
          const next = Math.round(
            event.nativeEvent.contentOffset.y / slideHeight,
          );
          setIndex(next);
        }}
        renderItem={({ item, index: i }: ListRenderItemInfo<Reel>) => (
          <ReelSlide
            reel={item}
            height={slideHeight}
            active={index === i}
            paused={reelPaused}
            onTogglePause={() => setReelPaused(!reelPaused)}
          />
        )}
      />

      <View style={[styles.top, { top: insets.top + 16 }]}>
        <Text style={styles.topTitle}>Ролики</Text>
        <Tap
          onPress={() => back("catalog")}
          style={styles.close}
          accessibilityLabel="Закрыть ролики"
        >
          <Icon name="close" size={18} color={C.white} strokeWidth={2.2} />
        </Tap>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.black },
  // Явно задаём размер: без этого Image/Animated.Image берёт intrinsic-размер
  // картинки и не растягивается на портретный экран.
  fullImage: { width: "100%", height: "100%" },
  top: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 3,
  },
  topTitle: {
    color: C.white,
    fontSize: 20,
    fontWeight: F.extrabold,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowRadius: 8,
  },
  close: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  progress: {
    position: "absolute",
    left: 16,
    right: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.3)",
    overflow: "hidden",
    zIndex: 2,
  },
  progressFill: { height: "100%", backgroundColor: C.white },
  pausedIcon: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -35,
    marginLeft: -35,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  info: {
    position: "absolute",
    left: 18,
    right: 80,
    zIndex: 2,
  },
  kindPill: {
    alignSelf: "flex-start",
    backgroundColor: C.blue,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  kindText: { color: C.white, fontSize: 11, fontWeight: F.bold },
  title: {
    color: C.white,
    fontSize: 19,
    fontWeight: F.extrabold,
  },
  caption: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13.5,
    lineHeight: 19,
    marginTop: 6,
  },
  cta: {
    marginTop: 12,
    alignSelf: "flex-start",
    backgroundColor: C.white,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  ctaText: { color: C.navy, fontSize: 13.5, fontWeight: F.bold },
  side: {
    position: "absolute",
    right: 14,
    gap: 18,
    zIndex: 2,
  },
  sideBtn: { alignItems: "center", gap: 3 },
  sideText: {
    color: C.white,
    fontSize: 11.5,
    fontWeight: F.semibold,
    textShadowColor: "rgba(0,0,0,0.45)",
    textShadowRadius: 6,
  },
});
