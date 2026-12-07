import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Tiny AsyncStorage-backed state hook. The first value is used only until the
 * stored JSON is restored, so the splash screen covers the hydration moment.
 */
export function usePersistedState<T>(
  key: string,
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(initial as T);
  const [ready, setReady] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!mounted.current || !raw) return;
        try {
          setValue(JSON.parse(raw) as T);
        } catch {
          // Ignore corrupt storage: keep the seed value.
        }
      })
      .finally(() => {
        if (mounted.current) setReady(true);
      });
    return () => {
      mounted.current = false;
    };
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {
      // Storage is best-effort; the app keeps working in memory.
    });
  }, [key, ready, value]);

  return [value, setValue, ready];
}

export const STORAGE_KEYS = {
  favorites: "misha:favorites:v1",
  trips: "misha:trips:v1",
  settings: "misha:settings:v1",
  messages: "misha:messages:v1",
  notifications: "misha:notifications:v1",
  reelLikes: "misha:reelLikes:v1",
} as const;
