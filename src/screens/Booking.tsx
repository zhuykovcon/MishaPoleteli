import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import { Counter, PrimaryButton, Tap, TopBar } from "../components/kit";
import { plural, priceLabel, tourTotal } from "../data/tours";
import { C, F } from "../theme";

type PaxForm = { name: string; phone: string; email: string };

const emptyForms = (): PaxForm[] =>
  Array.from({ length: 9 }, (_, index) => ({
    name: index === 0 ? "Питер Паркер" : "",
    phone: "",
    email: index === 0 ? "pauchok777@yandex.ru" : "",
  }));

export function BookingScreen() {
  const insets = useSafeAreaInsets();
  const {
    tour,
    back,
    p,
    changeP,
    openPax,
    togglePax,
    confirmBook,
  } = useApp();
  const [forms, setForms] = useState<PaxForm[]>(emptyForms);

  const updateForm = (index: number, key: keyof PaxForm, value: string) => {
    setForms((prev) =>
      prev.map((form, i) => (i === index ? { ...form, [key]: value } : form)),
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TopBar
        title="Бронирование"
        top={insets.top + 8}
        mode="back"
        onBack={() => back("tour")}
        hideBell
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.bkCard}>
          <Image source={tour.img} style={styles.bkImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bkName}>{tour.name.toUpperCase()}</Text>
            <Text style={styles.bkDates}>
              {tour.date}, {tour.days} дней
            </Text>
            <Text style={styles.bkPrice}>{priceLabel(tour)} / чел</Text>
          </View>
        </View>

        <Text style={styles.secH3}>Количество участников</Text>
        <View style={{ paddingHorizontal: 20 }}>
          <Counter
            value={p}
            onDec={() => changeP(-1)}
            onInc={() => changeP(1)}
            big
          />
        </View>

        {Array.from({ length: p }, (_, index) => index + 1).map((number) => {
          const isOpen = !!openPax[number];
          const form = forms[number - 1] ?? { name: "", phone: "", email: "" };
          return (
            <View
              key={number}
              style={[styles.pax, isOpen ? styles.paxOpen : null]}
            >
              <Tap
                onPress={() => togglePax(number)}
                style={styles.paxHead}
                accessibilityLabel={`Участник ${number}`}
              >
                <Text style={styles.paxTitle}>Участник {number}</Text>
                <View
                  style={{
                    transform: [{ rotate: isOpen ? "90deg" : "0deg" }],
                  }}
                >
                  <Icon name="chev" size={16} color={C.grey} strokeWidth={2.2} />
                </View>
              </Tap>
              {isOpen ? (
                <View style={styles.paxBody}>
                  <TextInput
                    style={styles.field}
                    placeholder="ФИО"
                    placeholderTextColor={C.muted}
                    value={form.name}
                    onChangeText={(v) => updateForm(number - 1, "name", v)}
                    autoCapitalize="words"
                  />
                  <TextInput
                    style={styles.field}
                    placeholder="Телефон"
                    placeholderTextColor={C.muted}
                    value={form.phone}
                    onChangeText={(v) => updateForm(number - 1, "phone", v)}
                    keyboardType="phone-pad"
                  />
                  <TextInput
                    style={styles.field}
                    placeholder="e-mail"
                    placeholderTextColor={C.muted}
                    value={form.email}
                    onChangeText={(v) => updateForm(number - 1, "email", v)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              ) : null}
            </View>
          );
        })}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Итого</Text>
          <Text style={styles.totalSum}>{tourTotal(tour, p)}</Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            title="Оплатить"
            variant="blue"
            onPress={() => confirmBook("Оплата прошла")}
          />
          <PrimaryButton
            title="Забронировать"
            onPress={() => confirmBook("Тур забронирован")}
          />
        </View>
        <Text style={styles.hint}>
          Бронь на {p} {plural(p)}. Детали придут в чат менеджера заботы.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  bkCard: {
    marginTop: 8,
    marginHorizontal: 20,
    backgroundColor: C.card,
    borderRadius: 22,
    padding: 14,
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  bkImage: { width: 86, height: 86, borderRadius: 16 },
  bkName: {
    color: C.navy,
    fontSize: 17,
    fontWeight: F.extrabold,
    letterSpacing: 0.4,
  },
  bkDates: { color: C.textSoft, fontSize: 12.5, marginTop: 3 },
  bkPrice: {
    color: C.navy,
    fontSize: 16,
    fontWeight: F.extrabold,
    marginTop: 7,
  },
  secH3: {
    color: "#2b3f5e",
    fontSize: 15,
    fontWeight: F.bold,
    marginTop: 22,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  pax: {
    marginTop: 14,
    marginHorizontal: 20,
    backgroundColor: C.soft,
    borderRadius: 18,
    overflow: "hidden",
  },
  paxOpen: {},
  paxHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  paxTitle: {
    color: "#2b3f5e",
    fontSize: 14.5,
    fontWeight: F.bold,
  },
  paxBody: { paddingHorizontal: 12, paddingBottom: 14, paddingTop: 2 },
  field: {
    width: "100%",
    backgroundColor: C.white,
    borderWidth: 1.5,
    borderColor: "transparent",
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    fontSize: 14.5,
    color: C.ink,
    marginTop: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginTop: 26,
    marginBottom: 16,
    marginHorizontal: 20,
  },
  totalLabel: { color: "#2b3f5e", fontSize: 16, fontWeight: F.bold },
  totalSum: { color: C.navy, fontSize: 26, fontWeight: F.extrabold },
  actions: { paddingHorizontal: 20, gap: 10 },
  hint: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 16,
    marginHorizontal: 30,
  },
});
