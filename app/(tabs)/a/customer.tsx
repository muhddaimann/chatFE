import React, { useEffect, useRef, useState } from "react";
import { View, KeyboardAvoidingView, Platform, Keyboard } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { FlashList, FlashListRef } from "@shopify/flash-list";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import Header from "../../../components/shared/header";
import ScrollTop from "../../../components/shared/scrollTop";
import ChatConsole from "../../../components/a/chatConsole";

type Message = {
  id: string;
  role: "customer" | "agent";
  text: string;
};

export default function Customer() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { onScroll, showScrollTop } = useGesture({
    controlNav: false,
  });

  const listRef = useRef<FlashListRef<Message> | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  useEffect(() => {
    const sub = Keyboard.addListener("keyboardDidShow", () => {
      requestAnimationFrame(() =>
        listRef.current?.scrollToEnd({ animated: true })
      );
    });
    return () => sub.remove();
  }, []);

  const handleSend = (text: string) => {
    setMessages((m) => [
      ...m,
      { id: `c-${Date.now()}`, role: "customer", text },
    ]);

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: "agent",
          text: "Thanks for reaching out. Let me check this for you.",
        },
      ]);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={60}
    >
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{ paddingHorizontal: tokens.spacing.lg }}>
          <Header title="Customer Support" subtitle="Online" />
        </View>

        <FlashList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          onScroll={(e) => onScroll(e.nativeEvent)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: tokens.spacing.lg,
          }}
          renderItem={({ item }) => {
            const isCustomer = item.role === "customer";
            return (
              <View
                style={{
                  alignSelf: isCustomer ? "flex-end" : "flex-start",
                  maxWidth: "78%",
                  marginBottom: tokens.spacing.sm,
                }}
              >
                <View
                  style={{
                    paddingVertical: tokens.spacing.sm,
                    paddingHorizontal: tokens.spacing.md,
                    borderRadius: tokens.radii.lg,
                    backgroundColor: isCustomer
                      ? colors.primary
                      : colors.surfaceVariant,
                  }}
                >
                  <Text
                    style={{
                      color: isCustomer ? colors.onPrimary : colors.onSurfaceVariant,
                      lineHeight: 20,
                    }}
                  >
                    {item.text}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        <ChatConsole onSend={handleSend} />

        <ScrollTop
          visible={showScrollTop}
          onPress={() =>
            listRef.current?.scrollToOffset({ offset: 0, animated: true })
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
}
