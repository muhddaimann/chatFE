import React from "react";
import { View, Pressable } from "react-native";
import { Text, Avatar, useTheme } from "react-native-paper";
import { Bell } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";
import useHome from "../../hooks/useHome";
import useUserModal from "./userModal";
import { router } from "expo-router";

function Header() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { data } = useHome({ simulate: false });
  const { openUserModal } = useUserModal();

  const initials = data?.msisdn
    ? data.msisdn
        .replace(/[^0-9]/g, "")
        .slice(-2)
        .toUpperCase()
    : "--";

  return (
    <View
      style={{
        paddingVertical: tokens.spacing.md,
        paddingHorizontal: tokens.spacing.lg,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.surfaceVariant ?? colors.surface,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: tokens.spacing.md,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            variant="labelSmall"
            style={{ opacity: tokens.typography.opacities.muted }}
          >
            Welcome
          </Text>

          <Text variant="titleMedium" numberOfLines={1}>
            {data?.msisdn ?? "—"}
          </Text>

          <Text
            variant="bodySmall"
            style={{
              marginTop: 2,
              opacity: tokens.typography.opacities.muted,
            }}
          >
            {data
              ? `${data.plan.name} · Expires ${data.plan.expiryDate}`
              : "Loading plan…"}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: tokens.spacing.sm,
          }}
        >
          <Pressable
            onPress={() => router.push("/a/newsflash")}
            style={{
              width: 44,
              height: 44,
              borderRadius: tokens.radii.full,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.surface,
            }}
          >
            <Bell size={20} color={colors.primary} />
          </Pressable>

          <Pressable onPress={openUserModal}>
            <Avatar.Text
              size={44}
              label={initials}
              style={{ backgroundColor: colors.primary }}
              labelStyle={{ color: colors.onPrimary, fontWeight: "700" }}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default React.memo(Header);
