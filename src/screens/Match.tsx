import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Chip, PrimaryButton, Tap, TopBar } from "../components/kit";
import { TOURS, priceLabel } from "../data/tours";
import { matchTours, type MatchResult } from "../lib/tourMatch";
import { C, F, NAV_SPACE } from "../theme";

const HINTS = [
  "Природа и треккинг",
  "Пляж и океан",
  "Гастрономия и вино",
  "Северное сияние",
  "Культура и храмы",
];

export function MatchScreen() {
  const insets = useSafeAreaInsets();
  const {
    back,
    openTour,
    setNotifOpen,
    unread,
  } = useApp();
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState("");
  const [dates, setDates] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (interests.trim().length < 2 || pending) return;
    setPending(true);
    setResult(null);
    setError(null);
    const parsedBudget = parseInt(budget.replace(/\D/g, ""), 10);
    try {
      const res = await matchTours({
        interests,
        ...(parsedBudget > 0 ? { budget: parsedBudget } : {}),
        ...(dates.trim() ? { dates } : {}),
      });
      setResult(res);
    } catch {
      setError("Не получилось подобрать туры. Попробуйте ещё раз.");
    } finally {
      setPending(false);
    }
  };

  const addHint = (hint: string) => {
    setInterests((prev) =>
      prev ? `${prev}, ${hint.toLowerCase()}` : hint,
    );
  };

  return (
    <View style={styles.screen}>
      <TopBar
        title="Подбор тура"
        top={insets.top + 8}
        mode="back"
        onBack={() => back("catalog")}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Text style={styles.label}>Что вам интересно?</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={interests}
            onChangeText={setInterests}
            placeholder="Например: хочу горы, вкусную еду и немного приключений"
            placeholderTextColor={C.muted}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.hints}>
            {HINTS.map((hint) => (
              <Chip
                key={hint}
                label={hint}
                onPress={() => addHint(hint)}
              />
            ))}
          </View>

          <Text style={styles.label}>Бюджет на человека</Text>
          <TextInput
            style={styles.input}
            value={budget}
            onChangeText={setBudget}
            placeholder="Например: 2500"
            placeholderTextColor={C.muted}
            keyboardType="numeric"
            inputMode="numeric"
          />

          <Text style={styles.label}>Когда хотите поехать?</Text>
          <TextInput
            style={styles.input}
            value={dates}
            onChangeText={setDates}
            placeholder="Например: весной 2027 или в июне"
            placeholderTextColor={C.muted}
          />

          <PrimaryButton
            title={pending ? "Подбираем туры…" : "Подобрать туры"}
            onPress={submit}
            disabled={pending || interests.trim().length < 2}
            style={{ marginTop: 4 }}
          />
          {pending ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color={C.blue} />
              <Text style={styles.loadingText}>
                Смотрим каталог и ваши пожелания
              </Text>
            </View>
          ) : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {result?.error ? (
            <Text style={styles.error}>{result.error}</Text>
          ) : null}
        </View>

        {result && !result.error ? (
          <View style={styles.summary}>
            <Text style={styles.summaryText}>{result.summary}</Text>
          </View>
        ) : null}

        {result?.picks.map((pick) => {
          const tour = TOURS.find((t) => t.id === pick.id);
          if (!tour) return null;
          return (
            <Tap
              key={pick.id}
              onPress={() => openTour(tour.id, "ai")}
              style={styles.pick}
              accessibilityLabel={`Открыть тур ${tour.name}`}
            >
              <Image source={tour.img} style={styles.pickImage} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.pickName}>
                  {tour.name} ·{" "}
                  <Text style={styles.pickPrice}>{priceLabel(tour)}</Text>
                </Text>
                <Text style={styles.pickDate}>{tour.date}</Text>
                <Text style={styles.pickReason}>{pick.reason}</Text>
              </View>
            </Tap>
          );
        })}

        <Text style={styles.footnote}>
          Подбор учитывает интересы, бюджет и даты. Если хотите точнее —
          добавьте пожелания словами.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  form: {
    paddingHorizontal: 18,
    paddingTop: 8,
    gap: 12,
  },
  label: {
    color: C.navy,
    fontSize: 13,
    fontWeight: F.semibold,
    marginBottom: -4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d6e0ee",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: C.navy,
    backgroundColor: C.white,
  },
  textarea: { minHeight: 90 },
  hints: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: -4,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },
  loadingText: { color: C.grey, fontSize: 12.5 },
  error: { color: "#c0392b", fontSize: 13 },
  summary: {
    marginTop: 12,
    marginHorizontal: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: "#eef3fb",
  },
  summaryText: { color: C.navy, fontSize: 14, lineHeight: 20 },
  pick: {
    marginTop: 12,
    marginHorizontal: 18,
    flexDirection: "row",
    gap: 12,
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 10,
    shadowColor: C.navy,
    shadowOpacity: 0.1,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  pickImage: { width: 84, height: 84, borderRadius: 14 },
  pickName: { color: C.navy, fontSize: 14.5, fontWeight: F.bold },
  pickPrice: { color: C.blue, fontSize: 13.5, fontWeight: F.semibold },
  pickDate: {
    color: C.blue,
    fontSize: 12.5,
    fontWeight: F.semibold,
    marginTop: 2,
  },
  pickReason: {
    color: C.textSoft,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  footnote: {
    color: C.muted,
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 18,
    marginHorizontal: 24,
    textAlign: "center",
  },
});
