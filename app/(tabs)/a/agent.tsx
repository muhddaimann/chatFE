import { ScrollView, View } from "react-native";
import { useTheme, Text } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import useMain from "../../../hooks/useCustomer";
import ScrollTop from "../../../components/shared/scrollTop";
import { useGesture } from "../../../hooks/useGesture";
import Header from "../../../components/shared/header";

export default function Agent() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { attendance, summary, loading } = useMain();
  const { scrollRef, onScroll, scrollToTop, showScrollTop } = useGesture({
    controlNav: false,
  });

  if (loading) return null;

  return (
    <>
      <ScrollView
        ref={scrollRef}
        onScroll={(e) => onScroll(e.nativeEvent)}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{
          paddingHorizontal: tokens.spacing.lg,
          paddingBottom: tokens.spacing["3xl"] * 2,
          gap: tokens.spacing.lg,
        }}
      >
        <Header title="Main" subtitle="All announcements & updates" />

        <View
          style={{
            padding: tokens.spacing.lg,
            borderRadius: tokens.radii.lg,
            backgroundColor: colors.surface,
          }}
        >
          <Text variant="titleMedium">Attendance Summary</Text>

          <View
            style={{
              marginTop: tokens.spacing.md,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text>Working: {summary.working}</Text>
            <Text>On Break: {summary.onBreak}</Text>
            <Text>Completed: {summary.completed}</Text>
          </View>
        </View>

        {attendance.map((a) => (
          <View
            key={a.agentId}
            style={{
              padding: tokens.spacing.lg,
              borderRadius: tokens.radii.lg,
              backgroundColor: colors.surface,
            }}
          >
            <Text variant="titleSmall">{a.name}</Text>
            <Text>{a.shift}</Text>
            <Text>Status: {a.status}</Text>
          </View>
        ))}
      </ScrollView>

      <ScrollTop visible={showScrollTop} onPress={scrollToTop} />
    </>
  );
}
