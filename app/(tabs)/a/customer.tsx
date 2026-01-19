import React, { useEffect, useRef } from "react";
import { View, KeyboardAvoidingView, Platform, Keyboard } from "react-native";
import { Text, useTheme, ActivityIndicator } from "react-native-paper";
import { FlashList, FlashListRef } from "@shopify/flash-list";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import Header from "../../../components/shared/header";
import ScrollTop from "../../../components/shared/scrollTop";
import ChatConsole from "../../../components/a/chatConsole";
import useCustomer from "../../../hooks/useCustomer";

export default function Customer() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { onScroll, showScrollTop } = useGesture({ controlNav: false });
  const listRef = useRef<FlashListRef<any> | null>(null);
  const { messages, loading, connecting, isTyping, sendMessage } =
    useCustomer();

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages.length, isTyping]);

  useEffect(() => {
    const sub = Keyboard.addListener("keyboardDidShow", () => {
      requestAnimationFrame(() =>
        listRef.current?.scrollToEnd({ animated: true })
      );
    });
    return () => sub.remove();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={60}
    >
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{ backgroundColor: colors.surface }}>
          <View style={{ paddingHorizontal: tokens.spacing.lg }}>
            <Header
              title="Customer Support"
              subtitle={connecting ? "Connecting…" : "Online"}
            />
          </View>
        </View>

        {loading ? (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ActivityIndicator />
          </View>
        ) : (
          <FlashList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            onScroll={(e) => onScroll(e.nativeEvent)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: tokens.spacing.lg,
              paddingTop: tokens.spacing.md,
              paddingBottom: tokens.spacing.md,
            }}
            renderItem={({ item }) => {
              const isCustomer = item.role === "customer";
              const bubbleBg = isCustomer
                ? colors.primary
                : colors.surfaceVariant;
              const textColor = isCustomer
                ? colors.onPrimary
                : colors.onSurface;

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
                      backgroundColor: bubbleBg,
                    }}
                  >
                    <Text
                      style={{
                        color: textColor,
                        lineHeight: 20,
                      }}
                    >
                      {item.text}
                    </Text>

                    <Text
                      variant="labelSmall"
                      style={{
                        marginTop: 4,
                        alignSelf: "flex-end",
                        color: isCustomer
                          ? colors.onPrimary
                          : colors.onSurfaceVariant,
                        opacity: 0.7,
                      }}
                    >
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </Text>
                  </View>
                </View>
              );
            }}
            ListFooterComponent={
              isTyping ? (
                <View
                  style={{
                    alignSelf: "flex-start",
                    marginTop: tokens.spacing.xs,
                    paddingVertical: tokens.spacing.xs,
                    paddingHorizontal: tokens.spacing.md,
                    borderRadius: tokens.radii.lg,
                    backgroundColor: colors.surfaceVariant,
                  }}
                >
                  <Text
                    variant="bodySmall"
                    style={{ color: colors.onSurfaceVariant }}
                  >
                    Agent is typing…
                  </Text>
                </View>
              ) : null
            }
          />
        )}

        <View style={{ backgroundColor: colors.surface }}>
          <ChatConsole onSend={sendMessage} />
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
