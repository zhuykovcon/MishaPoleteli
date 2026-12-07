export type Screen =
  | "splash"
  | "cover"
  | "catalog"
  | "all"
  | "tour"
  | "booking"
  | "trips"
  | "community"
  | "chat"
  | "profile"
  | "favorites"
  | "settings"
  | "passport"
  | "reels"
  | "match";

export const NAV_SCREENS: Screen[] = [
  "catalog",
  "all",
  "trips",
  "community",
  "profile",
  "favorites",
  "settings",
  "passport",
  "reels",
  "match",
];

export type Message = { me: boolean; text: string; time: string };

export type ChatAvatar = {
  label: string;
  colors: [string, string];
  emoji?: boolean;
  online?: boolean;
  size?: number;
};

export type Chat = {
  id: string;
  name: string;
  avatar: ChatAvatar;
  last: string;
  time: string;
  group: "mine" | "gen";
  seed: Message[];
};

export type NotificationTarget =
  | { kind: "tour"; id: string }
  | { kind: "chat"; id: string }
  | { kind: "trips" };

export type AppNotification = {
  id: number;
  ico: string;
  title: string;
  text: string;
  time: string;
  read: boolean;
  to: NotificationTarget;
};
