import React, { useState } from "react";
import { View } from "react-native";
import { TextInput, IconButton, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";

type Props = {
  onSend: (text: string) => void;
};

export default function ChatConsole({ onSend }: Props) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const [value, setValue] = useState("");

  const isDisabled = !value.trim();

  const handleSend = () => {
    if (isDisabled) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <View
      style={{
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        borderTopWidth: 1,
        borderColor: colors.outline,
        backgroundColor: colors.surface,
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.spacing.sm,
      }}
    >
      <TextInput
        mode="flat"
        placeholder="Message"
        value={value}
        onChangeText={setValue}
        underlineColor="transparent"
        activeUnderlineColor="transparent"
        style={{
          flex: 1,
          backgroundColor: colors.surfaceVariant,
          borderRadius: tokens.radii.lg,
          paddingHorizontal: tokens.spacing.md,
        }}
      />

      <IconButton
        icon="send"
        size={22}
        onPress={handleSend}
        disabled={isDisabled}
        iconColor={isDisabled ? colors.onSurfaceDisabled : colors.onPrimary}
        containerColor={isDisabled ? colors.surfaceVariant : colors.primary}
      />
    </View>
  );
}
