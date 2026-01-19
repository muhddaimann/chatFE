import React from "react";
import { View, ScrollView } from "react-native";
import {
  Text,
  useTheme,
  Card,
  Button,
  ProgressBar,
  Chip,
  Divider,
} from "react-native-paper";
import { Zap, Bell } from "lucide-react-native";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import useHome from "../../../hooks/useHome";
import FullLoading from "../../../components/shared/fullLoad";
import ScrollTop from "../../../components/shared/scrollTop";
import SectionHeader from "../../../components/shared/secHeader";
import Header from "../../../components/a/header";
import { useRouter } from "expo-router";

export default function Home() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const router = useRouter();
  const { scrollRef, onScroll, scrollToTop, showScrollTop } = useGesture();
  const { loading, data } = useHome();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <ScrollView
        ref={scrollRef}
        onScroll={(e) => onScroll(e.nativeEvent)}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: tokens.spacing.lg,
        }}
      >
        <View style={{ backgroundColor: colors.surface }}>
          <Header />
        </View>

        {loading || !data ? (
          <View style={{ padding: tokens.spacing.lg }}>
            <FullLoading layout={[1, 2, 2, 2, 2, 2]} />
          </View>
        ) : (
          <View
            style={{
              paddingVertical: tokens.spacing.md,
              paddingHorizontal: tokens.spacing.lg,
              gap: tokens.spacing.md,
            }}
          >
            <Card
              mode="elevated"
              style={{
                borderRadius: tokens.radii.lg,
                backgroundColor: colors.surface,
              }}
            >
              <Card.Content style={{ gap: tokens.spacing.md }}>
                <View>
                  <Text variant="titleSmall">{data.plan.name}</Text>
                  <Text
                    variant="bodySmall"
                    style={{ color: colors.onSurfaceVariant }}
                  >
                    Expires {data.plan.expiryDate}
                  </Text>
                </View>

                <Divider />

                {data.plan.usages.map((u) => {
                  const progress =
                    u.total > 0 ? Math.min(u.used / u.total, 1) : 0;

                  return (
                    <View key={u.type} style={{ gap: tokens.spacing.xs }}>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                        }}
                      >
                        <Text style={{ textTransform: "capitalize" }}>
                          {u.type}
                        </Text>
                        <Text variant="bodySmall">
                          {u.used}/{u.total} {u.unit}
                        </Text>
                      </View>

                      <ProgressBar progress={progress} color={colors.primary} />
                    </View>
                  );
                })}
              </Card.Content>
            </Card>

            <View
              style={{
                gap: tokens.spacing.sm,
              }}
            >
              <SectionHeader
                icon={<Zap size={18} color={colors.primary} />}
                head="Quick Actions"
              />

              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: tokens.spacing.sm,
                }}
              >
                {data.quickActions.map((a) => (
                  <Card
                    key={a.id}
                    mode="elevated"
                    style={{
                      flexBasis: "48%",
                      borderRadius: tokens.radii.md,
                      backgroundColor: colors.surface,
                    }}
                  >
                    <Card.Content
                      style={{
                        alignItems: "flex-start",
                        gap: tokens.spacing.xs,
                      }}
                    >
                      <Chip compact>{a.label}</Chip>
                    </Card.Content>
                  </Card>
                ))}
              </View>
            </View>

            <View
              style={{
                gap: tokens.spacing.sm,
              }}
            >
              <SectionHeader
                icon={<Bell size={18} color={colors.primary} />}
                head="Announcements"
                subHeader="Latest updates and notices"
                rightSlot={
                  <Button
                    mode="text"
                    compact
                    onPress={() => router.push("/a/newsflash")}
                    labelStyle={{
                      fontWeight: "600",
                      color: colors.primary,
                    }}
                  >
                    View all
                  </Button>
                }
              />

              {data.announcements.map((a) => (
                <Card
                  key={a.id}
                  mode="elevated"
                  style={{
                    borderRadius: tokens.radii.md,
                    backgroundColor: colors.surface,
                  }}
                >
                  <Card.Content style={{ gap: tokens.spacing.xs }}>
                    <Text variant="labelLarge">{a.title}</Text>
                    <Text
                      variant="bodySmall"
                      style={{ color: colors.onSurfaceVariant }}
                    >
                      {a.date}
                    </Text>
                    <Text>{a.description}</Text>
                  </Card.Content>
                </Card>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <ScrollTop visible={showScrollTop} onPress={scrollToTop} />
    </View>
  );
}
