import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { C, F, R } from "../theme";
import type { ChatAvatar } from "../types";
import { Icon, type IconName } from "./Icon";

export function Tap({
  children,
  onPress,
  disabled,
  style,
  accessibilityLabel,
  hitSlop = 6,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  hitSlop?: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={hitSlop}
      style={({ pressed }) => [
        style,
        pressed && !disabled ? { opacity: 0.82 } : null,
        disabled ? { opacity: 0.5 } : null,
      ]}
    >
      {children}
    </Pressable>
  );
}

export function IconButton({
  name,
  onPress,
  dot,
  label,
  style,
  size = 38,
  iconSize = 20,
}: {
  name: IconName;
  onPress?: () => void;
  dot?: boolean;
  label?: string;
  style?: StyleProp<ViewStyle>;
  size?: number;
  iconSize?: number;
}) {
  return (
    <Tap
      onPress={onPress}
      accessibilityLabel={label}
      style={[
        styles.iconBtn,
        { width: size, height: size, borderRadius: size * 0.34 },
        style,
      ]}
    >
      <Icon name={name} size={iconSize} color={C.navy} />
      {dot ? <View style={styles.dot} /> : null}
    </Tap>
  );
}

export function TopBar({
  title,
  top,
  mode = "menu",
  onMenu,
  onBack,
  onBell,
  unread = 0,
  hideBell,
}: {
  title: string;
  top: number;
  mode?: "menu" | "back";
  onMenu?: () => void;
  onBack?: () => void;
  onBell?: () => void;
  unread?: number;
  hideBell?: boolean;
}) {
  return (
    <View style={[styles.topbar, { paddingTop: top }]}>
      {mode === "back" ? (
        <IconButton name="back" onPress={onBack} label="Назад" />
      ) : (
        <IconButton name="menu" onPress={onMenu} label="Меню" />
      )}
      <Text style={styles.topTitle} numberOfLines={1}>
        {title}
      </Text>
      {hideBell ? (
        <View style={{ width: 38, height: 38 }} />
      ) : (
        <IconButton
          name="bell"
          onPress={onBell}
          label="Уведомления"
          dot={unread > 0}
        />
      )}
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  variant = "navy",
  disabled,
  style,
  icon,
  small,
}: {
  title: string;
  onPress?: () => void;
  variant?: "navy" | "blue" | "ghost" | "white";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  icon?: IconName;
  small?: boolean;
}) {
  const bg =
    variant === "navy"
      ? C.navy
      : variant === "blue"
        ? C.blue
        : variant === "ghost"
          ? "#edf1f6"
          : "#ffffff";
  const color =
    variant === "ghost" || variant === "white" ? C.navy : C.white;
  return (
    <Tap
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.btn,
        {
          backgroundColor: bg,
          paddingVertical: small ? 12 : 15,
          paddingHorizontal: small ? 18 : 26,
        },
        variant === "navy" && styles.btnNavyShadow,
        variant === "blue" && styles.btnBlueShadow,
        variant === "white" && styles.btnWhite,
        style,
      ]}
    >
      <View style={styles.btnInner}>
        {icon ? <Icon name={icon} size={16} color={color} /> : null}
        <Text style={[styles.btnText, { color, fontSize: small ? 13.5 : 15 }]}>
          {title}
        </Text>
      </View>
    </Tap>
  );
}

export function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Tap
      onPress={onPress}
      style={[
        styles.chip,
        active ? { backgroundColor: C.blue, borderColor: C.blue } : null,
      ]}
    >
      <Text
        style={[
          styles.chipText,
          active ? { color: C.white, fontWeight: F.semibold } : null,
        ]}
      >
        {label}
      </Text>
    </Tap>
  );
}

export function Counter({
  value,
  onDec,
  onInc,
  big,
}: {
  value: number;
  onDec: () => void;
  onInc: () => void;
  big?: boolean;
}) {
  const btn = big ? 38 : 34;
  return (
    <View style={[styles.counter, big ? styles.counterBig : null]}>
      <Tap
        onPress={onDec}
        style={[
          styles.counterBtn,
          { width: btn, height: btn, borderRadius: btn / 2 },
        ]}
        accessibilityLabel="Меньше"
      >
        <Text style={styles.counterSymbol}>−</Text>
      </Tap>
      <Text style={[styles.counterValue, big ? { fontSize: 18 } : null]}>
        {value}
      </Text>
      <Tap
        onPress={onInc}
        style={[
          styles.counterBtn,
          { width: btn, height: btn, borderRadius: btn / 2 },
        ]}
        accessibilityLabel="Больше"
      >
        <Text style={styles.counterSymbol}>+</Text>
      </Tap>
    </View>
  );
}

export function SectionHead({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.secHead}>
      <Text style={styles.secTitle}>{title}</Text>
      {action ? (
        <Tap onPress={onAction} hitSlop={8}>
          <Text style={styles.seeAll}>{action}</Text>
        </Tap>
      ) : null}
    </View>
  );
}

export function Avatar({
  avatar,
  size = 50,
}: {
  avatar: ChatAvatar;
  size?: number;
}) {
  return (
    <View style={{ width: size, height: size }}>
      <LinearGradient
        colors={avatar.colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: C.white,
            fontSize: avatar.emoji ? size * 0.44 : size * 0.34,
            fontWeight: F.bold,
          }}
        >
          {avatar.label}
        </Text>
      </LinearGradient>
      {avatar.online ? (
        <View
          style={[
            styles.onlineDot,
            {
              width: size * 0.24,
              height: size * 0.24,
              borderRadius: size * 0.12,
              borderWidth: Math.max(2, size * 0.05),
            },
          ]}
        />
      ) : null}
    </View>
  );
}

export function Badge({ value }: { value: number }) {
  if (!value) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{value > 99 ? "99+" : value}</Text>
    </View>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder,
  right,
}: {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  right?: React.ReactNode;
}) {
  return (
    <View style={styles.search}>
      <Icon name="search" size={19} color={C.grey} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={C.grey}
        style={styles.searchInput}
        returnKeyType="search"
      />
      {value ? (
        <IconButton
          name="close"
          size={38}
          iconSize={16}
          onPress={() => onChangeText("")}
          label="Очистить"
          style={styles.searchClear}
        />
      ) : (
        right
      )}
    </View>
  );
}

export function EmptyState({
  children,
  action,
  onAction,
}: {
  children: React.ReactNode;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{children}</Text>
      {action ? (
        <Tap onPress={onAction} hitSlop={8}>
          <Text style={styles.emptyAction}>{action} →</Text>
        </Tap>
      ) : null}
    </View>
  );
}

export function Field({
  placeholder,
  value,
  onChangeText,
  keyboardType,
  multiline,
  style,
  ...rest
}: {
  placeholder: string;
  value?: string;
  onChangeText?: (v: string) => void;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  style?: StyleProp<ViewStyle>;
} & Omit<TextInputProps, "style">) {
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor={C.muted}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      multiline={multiline}
      style={[styles.field, multiline ? styles.fieldMultiline : null, style as any]}
      {...rest}
    />
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

const styles = StyleSheet.create({
  iconBtn: {
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.danger,
    borderWidth: 2,
    borderColor: C.white,
  },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  topTitle: {
    flex: 1,
    textAlign: "center",
    color: C.navy,
    fontSize: 22,
    fontWeight: F.extrabold,
    letterSpacing: 0.2,
  },
  btn: {
    borderRadius: R.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  btnInner: { flexDirection: "row", alignItems: "center", gap: 8 },
  btnText: { fontWeight: F.bold },
  btnNavyShadow: {
    shadowColor: C.navy,
    shadowOpacity: 0.32,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  btnBlueShadow: {
    shadowColor: C.blue,
    shadowOpacity: 0.28,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  btnWhite: { borderWidth: 1, borderColor: C.line },
  chip: {
    borderRadius: R.pill,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    paddingVertical: 9,
    paddingHorizontal: 16,
  },
  chipText: { fontSize: 13, color: C.grey },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: C.soft,
    borderRadius: R.pill,
    paddingVertical: 7,
    paddingHorizontal: 8,
  },
  counterBig: { gap: 18, paddingVertical: 9, paddingHorizontal: 9 },
  counterBtn: { backgroundColor: C.navy, alignItems: "center", justifyContent: "center" },
  counterSymbol: {
    color: C.white,
    fontSize: 19,
    lineHeight: 22,
    fontWeight: F.medium,
  },
  counterValue: {
    minWidth: 22,
    textAlign: "center",
    color: C.navy,
    fontSize: 16,
    fontWeight: F.bold,
  },
  secHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  secTitle: { fontSize: 19, fontWeight: F.extrabold, color: C.navy },
  seeAll: { fontSize: 13, fontWeight: F.semibold, color: C.blue },
  onlineDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: C.green,
    borderColor: C.white,
  },
  badge: {
    marginLeft: "auto",
    minWidth: 20,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: R.pill,
    backgroundColor: C.danger,
    alignItems: "center",
  },
  badgeText: { color: C.white, fontSize: 11, fontWeight: F.bold },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: C.soft,
    borderRadius: R.pill,
    paddingLeft: 16,
    paddingRight: 4,
    paddingVertical: 4,
    marginHorizontal: 20,
    marginTop: 10,
    minHeight: 46,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#222222",
    paddingVertical: 0,
    minWidth: 0,
  },
  searchClear: { backgroundColor: C.white, borderWidth: 1, borderColor: C.line },
  empty: { paddingVertical: 40, paddingHorizontal: 30, alignItems: "center" },
  emptyText: {
    color: C.grey,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  emptyAction: {
    color: C.blue,
    fontSize: 13,
    fontWeight: F.semibold,
    marginTop: 14,
  },
  field: {
    width: "100%",
    backgroundColor: C.white,
    borderWidth: 1.5,
    borderColor: "transparent",
    borderRadius: R.field,
    paddingVertical: 13,
    paddingHorizontal: 16,
    fontSize: 14.5,
    color: C.ink,
    marginTop: 10,
  },
  fieldMultiline: { minHeight: 90, textAlignVertical: "top" },
  label: {
    fontSize: 13,
    fontWeight: F.semibold,
    color: C.navy,
    marginBottom: 2,
  },
});

export const kit = styles;
