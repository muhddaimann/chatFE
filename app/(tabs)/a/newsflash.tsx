import React from "react";
import { View, ScrollView } from "react-native";
import { Text, useTheme, Card } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import { useGesture } from "../../../hooks/useGesture";
import useHome from "../../../hooks/useHome";
import FullLoading from "../../../components/shared/fullLoad";
import ScrollTop from "../../../components/shared/scrollTop";
import Header from "../../../components/shared/header";

export default function Newsflash() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const { scrollRef, onScroll, scrollToTop, showScrollTop } = useGesture({
    controlNav: false,
  });

  const { loading, data } = useHome();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        ref={scrollRef}
        onScroll={(e) => onScroll(e.nativeEvent)}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: tokens.spacing.lg,
          paddingBottom: tokens.spacing.lg * 8,
          gap: tokens.spacing.lg,
        }}
      >
        <Header title="Newsflash" subtitle="All announcements and updates" />

        {loading || !data ? (
          <FullLoading layout={[1, 1, 1, 1]} />
        ) : (
          data.announcements.map((a) => (
            <Card
              key={a.id}
              mode="elevated"
              style={{ borderRadius: tokens.radii.md }}
            >
              <Card.Content>
                <Text variant="titleSmall">{a.title}</Text>
                <Text
                  style={{
                    marginTop: tokens.spacing.xs,
                    opacity: tokens.typography.opacities.muted,
                  }}
                >
                  {a.date}
                </Text>
                <Text style={{ marginTop: tokens.spacing.sm }}>
                  {a.description}
                </Text>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>

      <ScrollTop visible={showScrollTop} onPress={scrollToTop} />
    </View>
  );
}
