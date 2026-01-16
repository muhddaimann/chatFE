import React, { useMemo } from "react";
import { View } from "react-native";
import { Text, Avatar, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";
import useHome from "../../hooks/useHome";

type HeaderProps = {
  compact?: boolean;
};

export default function Header({ compact = false }: HeaderProps) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { data } = useHome({ simulate: false });

  const initials = useMemo(() => {
    if (!data?.msisdn) return "--";
    return data.msisdn
      .replace(/[^0-9]/g, "")
      .slice(-2)
      .toUpperCase();
  }, [data?.msisdn]);

  return (
    <View
      style={{
        paddingTop: compact ? tokens.spacing.md : tokens.spacing.lg,
        paddingBottom: tokens.spacing.md,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.surfaceVariant ?? colors.surface,
      }}
    >
      <View style={{ alignItems: "center", gap: tokens.spacing.sm }}>
        <Avatar.Text
          size={compact ? 44 : 56}
          label={initials}
          style={{ backgroundColor: colors.primary }}
          labelStyle={{ color: colors.onPrimary, fontWeight: "700" }}
        />

        <View style={{ alignItems: "center", gap: 2 }}>
          <Text variant={compact ? "titleSmall" : "titleMedium"}>
            {data?.msisdn ?? "—"}
          </Text>

          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
            {data?.plan.name ?? "—"}
          </Text>

          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
            Expires {data?.plan.expiryDate ?? "—"}
          </Text>
        </View>
      </View>
    </View>
  );
}
