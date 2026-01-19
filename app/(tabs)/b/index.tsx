import React, { useState } from "react";
import { View, Pressable } from "react-native";
import { Text, Divider, Switch, useTheme } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import Header from "../../../components/b/header";

export default function Settings() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const [notifications, setNotifications] = useState(true);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <View style={{ backgroundColor: colors.surface }}>
        <Header />
      </View>

      <View
        style={{
          paddingHorizontal: tokens.spacing.lg,
          paddingTop: tokens.spacing.lg,
          gap: tokens.spacing.lg,
        }}
      >
        <View>
          <Text
            variant="labelLarge"
            style={{
              marginBottom: tokens.spacing.sm,
              color: colors.onSurfaceVariant,
            }}
          >
            App
          </Text>
          <View
            style={{
              borderRadius: tokens.radii.lg,
              backgroundColor: colors.surface,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: tokens.spacing.lg,
                paddingVertical: tokens.spacing.md,
                justifyContent: "space-between",
              }}
            >
              <View style={{ gap: 2 }}>
                <Text variant="labelLarge" style={{ fontWeight: "600" }}>
                  Notifications
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Receive app notifications
                </Text>
              </View>

              <Switch
                value={notifications}
                onValueChange={setNotifications}
                color={colors.primary}
              />
            </View>

            <Divider />

            <Pressable
              style={({ pressed }) => ({
                paddingHorizontal: tokens.spacing.lg,
                paddingVertical: tokens.spacing.md,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <Text variant="labelLarge" style={{ fontWeight: "600" }}>
                About
              </Text>
              <Text
                variant="bodySmall"
                style={{ color: colors.onSurfaceVariant }}
              >
                LiveChat 1.0.0
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}
