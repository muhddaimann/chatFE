import React from "react";
import { View, Pressable } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";
import { router } from "expo-router";
import {
  Plus,
  ShoppingBag,
  MessageCircle,
  BarChart,
  Gift,
} from "lucide-react-native";

type QuickActionItem = {
  id: string;
  label: string;
  icon: string;
  route: string;
};

type Props = {
  actions: QuickActionItem[];
};

const ICON_MAP: Record<string, React.ReactNode> = {
  plus: <Plus />,
  "shopping-bag": <ShoppingBag />,
  "message-circle": <MessageCircle />,
  "bar-chart": <BarChart />,
  gift: <Gift />,
};

export default function QuickAction({ actions }: Props) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      {actions.map((a) => {
        const Icon = ICON_MAP[a.icon];

        return (
          <Pressable
            key={a.id}
            style={{ width: "25%" }}
            onPress={() => router.push(a.route)}
          >
            <Card
              mode="elevated"
              style={{
                marginHorizontal: tokens.spacing.xxs,
                borderRadius: tokens.radii.md,
                backgroundColor: colors.surface,
              }}
            >
              <Card.Content
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  gap: tokens.spacing.xs,
                  paddingVertical: tokens.spacing.md,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: colors.surfaceVariant,
                  }}
                >
                  {Icon &&
                    React.cloneElement(Icon as any, {
                      size: 20,
                      color: colors.primary,
                    })}
                </View>

                <Text
                  variant="labelSmall"
                  style={{
                    fontWeight: "600",
                    color: colors.onSurface,
                    textAlign: "center",
                  }}
                >
                  {a.label}
                </Text>
              </Card.Content>
            </Card>
          </Pressable>
        );
      })}
    </View>
  );
}
