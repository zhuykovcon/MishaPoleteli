import { createContext, useContext } from "react";
import type { Tour } from "./data/tours";
import type { AppNotification, Chat, Message, Screen } from "./types";

export type Settings = {
  push: boolean;
  mail: boolean;
  geo: boolean;
  dark: boolean;
};

export type AppContextValue = {
  cur: Screen;
  go: (screen: Screen) => void;
  back: (fallback: Screen) => void;

  tour: Tour;
  openTour: (id: string, source?: string) => void;

  p: number;
  changeP: (delta: number) => void;
  favs: Record<string, boolean>;
  toggleFav: (id: string) => void;
  favTours: Tour[];

  chip: number;
  setChip: (index: number) => void;
  q: string;
  setQ: (value: string) => void;
  hero: number;
  setHero: (index: number) => void;

  openPax: Record<number, boolean>;
  togglePax: (index: number) => void;

  mine: boolean;
  setMine: (value: boolean) => void;
  cq: string;
  setCq: (value: string) => void;

  trips: Record<string, number>;
  bookedTours: Tour[];
  cancelTrip: (id: string) => void;
  confirmBook: (kind: string) => void;

  drawer: boolean;
  setDrawer: (open: boolean) => void;
  notifOpen: boolean;
  setNotifOpen: (open: boolean) => void;
  notifs: AppNotification[];
  unread: number;
  markAllRead: () => void;
  openNotification: (notification: AppNotification) => void;

  chat: Chat;
  chatId: string;
  openChat: (id: string) => void;
  msgs: Record<string, Message[]>;
  draft: string;
  setDraft: (value: string) => void;
  sendMsg: () => void;
  unreadChats: number;

  settings: Settings;
  setSetting: (key: keyof Settings, value: boolean) => void;

  reelLikes: Record<string, boolean>;
  toggleReelLike: (id: string) => void;
  reelPaused: boolean;
  setReelPaused: (paused: boolean) => void;
  reelsStart: number;
  openReels: (index: number) => void;

  toast: (message: string) => void;
};

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppContext.Provider");
  return value;
}
