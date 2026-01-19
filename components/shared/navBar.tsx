import React, { useEffect, useRef } from "react";
import { View, Pressable, Animated, Platform } from "react-native";
import {
  Home,
  Settings,
  Plus,
  LogOut,
  MessageCircle,
  Headset,
} from "lucide-react-native";
import { Text, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";
import { useAuth } from "../../contexts/authContext";
import { useOverlay } from "../../contexts/overlayContext";
import { useTabs } from "../../contexts/tabContext";
import { router } from "expo-router";

const TAB_META: Record<"a" | "b", { label: string; icon: React.ReactNode }> = {
  a: { label: "Home", icon: <Home /> },
  b: { label: "Settings", icon: <Settings /> },
};

export default function FloatingTabBar({ state, navigation }: any) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { signOut } = useAuth();
  const { modal, dismissModal } = useOverlay();
  const { hideTabBar, setHideTabBar } = useTabs();
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: hideTabBar ? 112 : 0,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: hideTabBar ? 0 : 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [hideTabBar]);

  useEffect(() => {
    setHideTabBar(false);
  }, [state.index]);

  const activeIndex = state.index;
  const activeRoute = state.routes[activeIndex].name as "a" | "b";
  const danger = activeRoute === "b";

  const openActions = () => {
    if (danger) {
      signOut();
      return;
    }

    modal({
      content: (
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: tokens.radii.xl,
            paddingVertical: tokens.spacing.md,
            paddingHorizontal: tokens.spacing.lg,
            gap: tokens.spacing.xl,
            borderWidth: 1,
            borderColor: colors.outline,
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOpacity: 0.18,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 10 },
              },
              android: { elevation: 12 },
            }),
          }}
        >
          <ActionItem
            label="Live Chat (Customer)"
            icon={<MessageCircle size={24} color={colors.primary} />}
            onPress={() => {
              dismissModal();
              router.push("/a/customer");
            }}
          />

          <ActionItem
            label="Live Chat (Agent)"
            icon={<Headset size={24} color={colors.primary} />}
            onPress={() => {
              dismissModal();
              router.push("/a/agent");
            }}
          />
        </View>
      ),
    });
  };

  return (
    <Animated.View
      style={{
        position: "absolute",
        bottom: tokens.spacing["2xl"],
        width: "100%",
        alignItems: "center",
        transform: [{ translateY }],
        opacity,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: tokens.spacing.lg,
        }}
      >
        {/* Main tab container */}
        <View
          style={{
            height: 72,
            borderRadius: tokens.radii.full,
            backgroundColor: colors.surface,
            flexDirection: "row",
            paddingHorizontal: tokens.spacing.lg,

            // outline + soft lift
            borderWidth: 1,
            borderColor: colors.outline,
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOpacity: 0.16,
                shadowRadius: 20,
                shadowOffset: { width: 0, height: 10 },
              },
              android: { elevation: 14 },
            }),
          }}
        >
          {state.routes.map((route: any, index: number) => {
            const focused = index === activeIndex;
            const meta = TAB_META[route.name as "a" | "b"];
            if (!meta) return null;

            return (
              <NavButton
                key={route.key}
                active={focused}
                label={meta.label}
                icon={meta.icon}
                color={focused ? colors.primary : colors.onSurfaceVariant}
                onPress={() => navigation.navigate(route.name)}
              />
            );
          })}
        </View>

        {/* Floating action */}
        <Pressable
          onPress={openActions}
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: danger ? colors.error : colors.primary,
            alignItems: "center",
            justifyContent: "center",

            // stronger focal depth
            borderWidth: 1,
            borderColor: danger ? colors.error : colors.primary,
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOpacity: 0.28,
                shadowRadius: 24,
                shadowOffset: { width: 0, height: 14 },
              },
              android: { elevation: 18 },
            }),
          }}
        >
          {danger ? (
            <LogOut size={26} color={colors.onError} />
          ) : (
            <Plus size={32} color={colors.onPrimary} />
          )}
        </Pressable>
      </View>
    </Animated.View>
  );
}

function NavButton({
  active,
  icon,
  label,
  color,
  onPress,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        width: 88,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 12,
      }}
    >
      {React.cloneElement(icon as any, {
        size: 26,
        color,
        strokeWidth: active ? 2.6 : 2.2,
      })}

      {active && (
        <Text
          variant="labelMedium"
          style={{
            marginTop: 6,
            color,
            fontWeight: "600",
          }}
        >
          {label}
        </Text>
      )}

      {active && (
        <View
          style={{
            marginTop: 6,
            width: 24,
            height: 4,
            borderRadius: 2,
            backgroundColor: color,
          }}
        />
      )}
    </Pressable>
  );
}

function ActionItem({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        paddingVertical: 12,
      }}
    >
      {icon}
      <Text variant="bodyLarge">{label}</Text>
    </Pressable>
  );
}
