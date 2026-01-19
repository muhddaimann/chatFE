import React, { useState } from "react";
import { View, TextInput, Pressable } from "react-native";
import { useTheme, IconButton } from "react-native-paper";
import { Send } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";

type ChatConsoleProps = {
  onSend: (message: string) => void;
  disabled?: boolean;
};

export default function ChatConsole({
  onSend,
  disabled = false,
}: ChatConsoleProps) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-end",
        gap: tokens.spacing.sm,
        paddingHorizontal: tokens.spacing.lg,
        paddingVertical: tokens.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.surfaceVariant ?? colors.surface,
        backgroundColor: colors.background,
      }}
    >
      <View
        style={{
          flex: 1,
          borderRadius: tokens.radii.lg,
          backgroundColor: colors.surface,
          paddingHorizontal: tokens.spacing.md,
          paddingVertical: tokens.spacing.sm,
        }}
      >
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a message…"
          placeholderTextColor={colors.onSurfaceVariant}
          multiline
          editable={!disabled}
          style={{
            color: colors.onSurface,
            maxHeight: 120,
          }}
        />
      </View>

      <Pressable
        onPress={handleSend}
        disabled={disabled || !text.trim()}
        style={({ pressed }) => ({
          width: 44,
          height: 44,
          borderRadius: tokens.radii.full,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: disabled
            ? colors.surfaceVariant
            : colors.primary,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Send size={20} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}
