import React, { useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../AppContext";
import { Icon } from "../components/Icon";
import {
  Avatar,
  SearchBar,
  Tap,
  TopBar,
} from "../components/kit";
import { CHATS } from "../data/community";
import { C, F, NAV_SPACE } from "../theme";

export function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const {
    mine,
    setMine,
    cq,
    setCq,
    openChat,
    msgs,
    setDrawer,
    setNotifOpen,
    unread,
  } = useApp();

  const visibleChats = CHATS.filter(
    (chat) =>
      chat.group === (mine ? "mine" : "gen") &&
      (!cq.trim() ||
        `${chat.name} ${chat.last}`
          .toLowerCase()
          .includes(cq.trim().toLowerCase())),
  );

  return (
    <View style={styles.screen}>
      <TopBar
        title="Сообщество"
        top={insets.top + 8}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotifOpen(true)}
        unread={unread}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: NAV_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.tabs}>
          <Tap
            onPress={() => setMine(true)}
            style={[styles.tab, mine ? styles.tabOn : null]}
          >
            <Text style={[styles.tabText, mine ? styles.tabTextOn : null]}>
              Мои туры
            </Text>
          </Tap>
          <Tap
            onPress={() => setMine(false)}
            style={[styles.tab, !mine ? styles.tabOn : null]}
          >
            <Text style={[styles.tabText, !mine ? styles.tabTextOn : null]}>
              Общие чаты
            </Text>
          </Tap>
        </View>

        <SearchBar value={cq} onChangeText={setCq} placeholder="Искать" />

        <Text style={styles.sectionLabel}>
          {mine ? "Текущая поездка" : "Общие чаты"}
        </Text>

        {visibleChats.map((chat) => {
          const list = msgs[chat.id] ?? [];
          const last = list[list.length - 1];
          const preview =
            chat.group === "gen" && !last?.me ? chat.last : last?.text;
          return (
            <Tap
              key={chat.id}
              onPress={() => openChat(chat.id)}
              style={styles.chatRow}
              accessibilityLabel={chat.name}
            >
              <Avatar avatar={chat.avatar} />
              <View style={styles.chatMid}>
                <Text style={styles.chatName}>{chat.name}</Text>
                <Text style={styles.chatMsg} numberOfLines={1}>
                  {preview}
                </Text>
              </View>
              <View style={styles.chatRight}>
                <Text style={styles.chatTime}>{last?.time ?? chat.time}</Text>
                {chat.group === "mine" ? (
                  <Icon
                    name="check"
                    size={15}
                    color={C.blue}
                    strokeWidth={2.6}
                  />
                ) : null}
              </View>
            </Tap>
          );
        })}

        {mine ? (
          <>
            <Text style={styles.sectionLabel}>Прошлые поездки</Text>
            <Text style={styles.emptyText}>
              Здесь появятся чаты ваших прошлых путешествий
            </Text>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

export function ChatScreen() {
  const insets = useSafeAreaInsets();
  const {
    chat,
    msgs,
    chatId,
    draft,
    setDraft,
    sendMsg,
    back,
  } = useApp();
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const messages = msgs[chatId] ?? [];

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 40);
    return () => clearTimeout(timer);
  }, [messages.length, chatId]);

  return (
    <KeyboardAvoidingView
      style={styles.chatScreen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TopBar
        title={chat.name}
        top={insets.top + 8}
        mode="back"
        onBack={() => back("community")}
        hideBell
      />
      <ScrollView
        ref={scrollRef}
        style={styles.chatBody}
        contentContainerStyle={styles.chatBodyContent}
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: false })
        }
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map((message, index) => (
          <View
            key={`${index}-${message.time}`}
            style={[styles.bubble, message.me ? styles.bubbleMe : null]}
          >
            <Text
              style={[
                styles.bubbleText,
                message.me ? styles.bubbleTextMe : null,
              ]}
            >
              {message.text}
            </Text>
            <Text
              style={[
                styles.bubbleTime,
                message.me ? styles.bubbleTimeMe : null,
              ]}
            >
              {message.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.chatInput, { paddingBottom: insets.bottom + 10 }]}>
        <TextInput
          style={styles.chatField}
          placeholder="Сообщение"
          placeholderTextColor={C.muted}
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={sendMsg}
          returnKeyType="send"
        />
        <Tap
          onPress={sendMsg}
          style={styles.sendBtn}
          accessibilityLabel="Отправить"
        >
          <Icon name="send" size={18} color={C.white} />
        </Tap>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },
  tabs: { flexDirection: "row", gap: 6, paddingHorizontal: 20, paddingTop: 8 },
  tab: {
    flex: 1,
    paddingVertical: 11,
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
    alignItems: "center",
  },
  tabOn: { borderBottomColor: C.blue },
  tabText: { color: C.grey, fontSize: 14, fontWeight: F.semibold },
  tabTextOn: { color: C.blue },
  sectionLabel: {
    paddingTop: 20,
    paddingBottom: 6,
    paddingHorizontal: 20,
    color: "#9aa5b5",
    fontSize: 13,
    fontWeight: F.bold,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  chatMid: { flex: 1, minWidth: 0 },
  chatName: { color: C.ink, fontSize: 15, fontWeight: F.bold },
  chatMsg: { color: C.grey, fontSize: 13.5, marginTop: 3 },
  chatRight: { alignItems: "flex-end", gap: 4 },
  chatTime: { color: C.muted, fontSize: 11.5 },
  emptyText: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    color: C.muted,
    fontSize: 13.5,
  },
  chatScreen: { flex: 1, backgroundColor: C.bg },
  chatBody: { flex: 1 },
  chatBodyContent: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 8,
  },
  bubble: {
    maxWidth: "78%",
    backgroundColor: C.white,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignSelf: "flex-start",
    shadowColor: "#142850",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  bubbleMe: { alignSelf: "flex-end", backgroundColor: C.blue },
  bubbleText: { color: C.ink, fontSize: 14, lineHeight: 19 },
  bubbleTextMe: { color: C.white },
  bubbleTime: {
    color: C.ink,
    opacity: 0.55,
    fontSize: 10.5,
    marginTop: 3,
    textAlign: "right",
  },
  bubbleTimeMe: { color: C.white, opacity: 0.7 },
  chatInput: {
    flexDirection: "row",
    gap: 8,
    paddingTop: 10,
    paddingHorizontal: 14,
    backgroundColor: C.white,
  },
  chatField: {
    flex: 1,
    backgroundColor: C.soft,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14.5,
    color: C.ink,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.navy,
    alignItems: "center",
    justifyContent: "center",
  },
});
