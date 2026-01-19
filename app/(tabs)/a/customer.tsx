import React, { useEffect, useRef, useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Keyboard,
} from "react-native";
import { Text, TextInput, useTheme } from "react-native-paper";
import { FlashList, FlashListRef } from "@shopify/flash-list";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import Header from "../../../components/shared/header";
import ScrollTop from "../../../components/shared/scrollTop";

type Message = {
  id: string;
  role: "customer" | "agent";
  text: string;
};

export default function ChatScreen() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const { onScroll, showScrollTop } = useGesture({
    controlNav: false,
  });

  const listRef = useRef<FlashListRef<Message> | null>(null);

  const [input, setInput] = useState("");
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

  const sendMessage = () => {
    if (!input.trim()) return;

    const text = input;
    setInput("");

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
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <View style={{ flex: 1 }}>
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
            paddingVertical: tokens.spacing.md,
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
                      color: isCustomer ? colors.onPrimary : colors.onSurface,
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

        <View
          style={{
            paddingHorizontal: tokens.spacing.md,
            paddingVertical: tokens.spacing.sm,
            borderTopWidth: 1,
            borderColor: colors.outline,
            backgroundColor: colors.surface,
            flexDirection: "row",
            alignItems: "flex-end",
            gap: tokens.spacing.sm,
          }}
        >
          <TextInput
            mode="flat"
            placeholder="Message"
            value={input}
            onChangeText={setInput}
            multiline
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            style={{
              flex: 1,
              backgroundColor: colors.surfaceVariant,
              borderRadius: tokens.radii.lg,
              paddingHorizontal: tokens.spacing.md,
            }}
          />

          <Pressable
            onPress={sendMessage}
            disabled={!input.trim()}
            style={{
              opacity: input.trim() ? 1 : 0.4,
              paddingHorizontal: tokens.spacing.md,
              paddingVertical: tokens.spacing.sm,
              borderRadius: tokens.radii.lg,
              backgroundColor: colors.primary,
              justifyContent: "center",
            }}
          >
            <Text style={{ color: colors.onPrimary, fontWeight: "600" }}>
              Send
            </Text>
          </Pressable>
        </View>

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
