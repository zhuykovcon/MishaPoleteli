import React from "react";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon, type IconName } from "../components/Icon";
import { Tap, TopBar } from "../components/kit";
import { C, F, NAV_SPACE } from "../theme";

function MenuItem({
  icon,
  title,
  onPress,
  last,
}: {
  icon: IconName;
  title: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Tap onPress={onPress} style={[styles.mitem, !last ? styles.mitemBorder : null]}>
      <Icon name={icon} size={19} color={C.blue} />
      <Text style={styles.mitemText}>{title}</Text>
      <Icon name="chev" size={16} color="#c3ccd8" strokeWidth={2} />
    </Tap>
  );
}

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const {
    go,
    toast,
    setDrawer,
    setNotifOpen,
    unread,
  } = useApp();

  return (
    <View style={styles.screen}>
      <TopBar
        title="Профиль"
        top={insets.top + 8}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profTop}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 52 }}>🕷️</Text>
          </View>
          <Tap
            onPress={() => toast("Редактирование профиля скоро появится")}
            style={styles.pencil}
            accessibilityLabel="Редактировать"
          >
            <Icon name="pencil" size={15} color={C.white} strokeWidth={2} />
          </Tap>
        </View>
        <Text style={styles.name}>Питер Паркер</Text>
        <Text style={styles.mail}>pauchok777@yandex.ru</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>360</Text>
            <Text style={styles.statLabel}>Баллы</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Уровень</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>15</Text>
            <Text style={styles.statLabel}>Бейджи</Text>
          </View>
        </View>

        <View style={styles.menuList}>
          <MenuItem
            icon="passport"
            title="Паспорт полетевшего"
            onPress={() => go("passport")}
          />
          <MenuItem
            icon="heart"
            title="Избранное"
            onPress={() => go("favorites")}
          />
          <MenuItem
            icon="trips"
            title="Мои поездки"
            onPress={() => go("trips")}
          />
          <MenuItem
            icon="gear"
            title="Настройки"
            onPress={() => go("settings")}
            last
          />
        </View>
      </ScrollView>
    </View>
  );
}

export function PassportScreen() {
  const insets = useSafeAreaInsets();
  const { bookedTours, back, setNotifOpen, unread } = useApp();

  return (
    <View style={styles.screen}>
      <TopBar
        title="Паспорт"
        top={insets.top + 8}
        mode="back"
        onBack={() => back("profile")}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{bookedTours.length}</Text>
            <Text style={styles.statLabel}>Поездки</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>Страны</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>360</Text>
            <Text style={styles.statLabel}>Баллы</Text>
          </View>
        </View>

        <Text style={styles.secH3}>Штампы</Text>
        <View style={styles.stampGrid}>
          {["🇧🇷 Бразилия", "🇹🇷 Турция", "🇬🇪 Грузия", "🇲🇦 Марокко"].map(
            (stamp) => (
              <View key={stamp} style={styles.stamp}>
                <Text style={styles.stampText}>{stamp}</Text>
              </View>
            ),
          )}
        </View>

        <Text style={styles.secH3}>До 8 уровня — 140 баллов</Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      </ScrollView>
    </View>
  );
}

export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const {
    settings,
    setSetting,
    openChat,
    back,
    setNotifOpen,
    unread,
  } = useApp();

  const rows: { key: keyof typeof settings; label: string }[] = [
    { key: "push", label: "Push-уведомления" },
    { key: "mail", label: "Рассылка на e-mail" },
    { key: "geo", label: "Геолокация в поездке" },
    { key: "dark", label: "Тёмная тема" },
  ];

  return (
    <View style={styles.screen}>
      <TopBar
        title="Настройки"
        top={insets.top + 8}
        mode="back"
        onBack={() => back("profile")}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuList}>
          {rows.map((row, index) => (
            <View
              key={row.key}
              style={[
                styles.setRow,
                index < rows.length - 1 ? styles.mitemBorder : null,
              ]}
            >
              <Text style={styles.setLabel}>{row.label}</Text>
              <Switch
                value={settings[row.key]}
                onValueChange={(value) => setSetting(row.key, value)}
                trackColor={{ false: "#d3dbe6", true: C.blue }}
                ios_backgroundColor="#d3dbe6"
                thumbColor={C.white}
              />
            </View>
          ))}
        </View>

        <View style={styles.menuList}>
          <MenuItem
            icon="help"
            title="Написать в поддержку"
            onPress={() => openChat("care")}
            last
          />
        </View>
        <Text style={styles.version}>Миша, полетели! · версия 1.1</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  profTop: {
    alignItems: "center",
    paddingTop: 26,
    position: "relative",
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "#141a2e",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: C.white,
    shadowColor: "#142850",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  pencil: {
    position: "absolute",
    left: "50%",
    marginLeft: 40,
    bottom: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.blue,
    borderWidth: 3,
    borderColor: C.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: C.blue,
    shadowOpacity: 0.4,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  name: {
    color: C.ink,
    fontSize: 22,
    fontWeight: F.extrabold,
    textAlign: "center",
    marginTop: 14,
  },
  mail: {
    color: C.grey,
    fontSize: 13.5,
    textAlign: "center",
    marginTop: 4,
  },
  stats: {
    flexDirection: "row",
    gap: 10,
    marginHorizontal: 20,
    marginTop: 20,
  },
  stat: {
    flex: 1,
    backgroundColor: C.soft,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  statValue: { color: C.navy, fontSize: 20, fontWeight: F.extrabold },
  statLabel: {
    color: C.grey,
    fontSize: 11.5,
    fontWeight: F.semibold,
    marginTop: 2,
  },
  menuList: {
    marginHorizontal: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 20,
    overflow: "hidden",
  },
  mitem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 15,
    paddingHorizontal: 16,
    backgroundColor: C.white,
  },
  mitemBorder: { borderBottomWidth: 1, borderBottomColor: C.line },
  mitemText: {
    flex: 1,
    color: "#2b3f5e",
    fontSize: 14.5,
    fontWeight: F.semibold,
  },
  secH3: {
    color: "#2b3f5e",
    fontSize: 15,
    fontWeight: F.bold,
    marginTop: 22,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  stampGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginHorizontal: 20,
  },
  stamp: {
    width: "48%",
    flexGrow: 1,
    backgroundColor: C.soft,
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
  },
  stampText: { color: C.navy, fontSize: 14, fontWeight: F.bold },
  progressTrack: {
    marginHorizontal: 20,
    height: 10,
    borderRadius: 6,
    backgroundColor: C.soft,
    overflow: "hidden",
  },
  progressFill: {
    width: "72%",
    height: "100%",
    borderRadius: 6,
    backgroundColor: C.blue,
  },
  setRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: C.white,
  },
  setLabel: {
    color: "#2b3f5e",
    fontSize: 14.5,
    fontWeight: F.semibold,
  },
  version: {
    color: C.muted,
    fontSize: 11.5,
    textAlign: "center",
    marginTop: 20,
  },
});
