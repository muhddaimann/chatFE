import React from "react";
import { View, ScrollView } from "react-native";
import { Text, useTheme, Card, Button } from "react-native-paper";
import { Zap, Bell } from "lucide-react-native";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import useHome from "../../../hooks/useHome";
import FullLoading from "../../../components/shared/fullLoad";
import ScrollTop from "../../../components/shared/scrollTop";
import SectionHeader from "../../../components/shared/secHeader";
import Header from "../../../components/a/header";

export default function Home() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { scrollRef, onScroll, scrollToTop, showScrollTop } = useGesture();
  const { loading, data } = useHome();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header />

      {loading || !data ? (
        <View style={{ flex: 1, padding: tokens.spacing.lg }}>
          <FullLoading layout={[1, 2, 2, 2, 2, 2]} />
        </View>
      ) : (
        <ScrollView
          ref={scrollRef}
          onScroll={(e) => onScroll(e.nativeEvent)}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: tokens.spacing.lg,
            gap: tokens.spacing.lg,
          }}
        >
          <Card mode="elevated" style={{ borderRadius: tokens.radii.lg }}>
            <Card.Content style={{ gap: tokens.spacing.sm }}>
              {data.plan.balances.map((b) => (
                <View
                  key={b.label}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text>{b.label}</Text>
                  <Text>
                    {b.value}
                    {b.unit ? ` ${b.unit}` : ""}
                  </Text>
                </View>
              ))}
            </Card.Content>
          </Card>

          <View style={{ gap: tokens.spacing.sm }}>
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
                  }}
                >
                  <Card.Content>
                    <Text>{a.label}</Text>
                  </Card.Content>
                </Card>
              ))}
            </View>
          </View>

          <View style={{ gap: tokens.spacing.sm }}>
            <SectionHeader
              icon={<Bell size={18} color={colors.primary} />}
              head="Announcements"
              subHeader="Latest updates and notices"
              rightSlot={
                <Button
                  mode="text"
                  compact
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
                style={{ borderRadius: tokens.radii.md }}
              >
                <Card.Content>
                  <Text>{a.title}</Text>
                  <Text
                    style={{
                      marginTop: tokens.spacing.xs,
                      opacity: tokens.typography.opacities.muted,
                    }}
                  >
                    {a.description}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        </ScrollView>
      )}

      <ScrollTop visible={showScrollTop} onPress={scrollToTop} />
    </View>
  );
}
