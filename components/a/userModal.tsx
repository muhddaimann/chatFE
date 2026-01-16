import React from "react";
import { View } from "react-native";
import { Text, Avatar, Divider, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";
import useHome from "../../hooks/useHome";
import { useOverlay } from "../../contexts/overlayContext";

export default function UserModal() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { modal } = useOverlay();
  const { data } = useHome();

  if (!data) {
    return { openUserModal: () => {} };
  }

  const initials = data.msisdn
    .replace(/[^0-9]/g, "")
    .slice(-2)
    .toUpperCase();

  const openUserModal = () => {
    modal({
      content: (
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: tokens.radii.xl,
            paddingVertical: tokens.spacing["2xl"],
            paddingHorizontal: tokens.spacing.xl,
            gap: tokens.spacing.lg,
          }}
        >
          {/* Profile */}
          <View
            style={{
              alignItems: "center",
              gap: tokens.spacing.sm,
            }}
          >
            <Avatar.Text
              size={64}
              label={initials}
              style={{ backgroundColor: colors.primary }}
              labelStyle={{
                color: colors.onPrimary,
                fontWeight: "700",
                letterSpacing: 1,
              }}
            />

            <View style={{ alignItems: "center", gap: 2 }}>
              <Text variant="titleMedium">{data.msisdn}</Text>
              <Text
                variant="bodySmall"
                style={{ color: colors.onSurfaceVariant }}
              >
                Active Subscriber
              </Text>
            </View>
          </View>

          <Divider />

          {/* Plan Info */}
          <View style={{ gap: tokens.spacing.md }}>
            <View>
              <Text
                variant="labelSmall"
                style={{ color: colors.onSurfaceVariant }}
              >
                Current Plan
              </Text>
              <Text variant="bodyLarge">{data.plan.name}</Text>
            </View>

            <View>
              <Text
                variant="labelSmall"
                style={{ color: colors.onSurfaceVariant }}
              >
                Plan Expiry
              </Text>
              <Text variant="bodyLarge">{data.plan.expiryDate}</Text>
            </View>
          </View>
        </View>
      ),
    });
  };

  return { openUserModal };
}
