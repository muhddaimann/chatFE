import {
  MD3DarkTheme,
  MD3LightTheme,
  configureFonts,
  type MD3Theme,
} from "react-native-paper";

const make = (
  family: string,
  weight: "400" | "700",
  fontSize: number,
  lineHeight: number,
  letterSpacing = 0
) => ({
  fontFamily: family,
  fontWeight: weight,
  fontSize,
  lineHeight,
  letterSpacing,
});

const fontConfig = {
  displayLarge: make("ComicNeue_700Bold", "700", 57, 64),
  displayMedium: make("ComicNeue_700Bold", "700", 45, 52),
  displaySmall: make("ComicNeue_700Bold", "700", 36, 44),

  headlineLarge: make("ComicNeue_700Bold", "700", 32, 40),
  headlineMedium: make("ComicNeue_700Bold", "700", 28, 36),
  headlineSmall: make("ComicNeue_700Bold", "700", 24, 32),

  titleLarge: make("ComicNeue_700Bold", "700", 22, 28),
  titleMedium: make("ComicNeue_700Bold", "700", 16, 24, 0.1),
  titleSmall: make("ComicNeue_700Bold", "700", 14, 20, 0.1),

  labelLarge: make("ComicNeue_700Bold", "700", 14, 20, 0.1),
  labelMedium: make("ComicNeue_400Regular", "400", 12, 16, 0.5),
  labelSmall: make("ComicNeue_400Regular", "400", 11, 16, 0.5),

  bodyLarge: make("ComicNeue_400Regular", "400", 16, 24),
  bodyMedium: make("ComicNeue_400Regular", "400", 14, 20),
  bodySmall: make("ComicNeue_400Regular", "400", 12, 16),
};

const fonts = configureFonts({ config: fontConfig });

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 12,
  fonts,
  colors: {
    ...MD3LightTheme.colors,

    // BRAND
    primary: "#F37021", // U Mobile orange
    onPrimary: "#FFFFFF",
    primaryContainer: "#FFD8BF",
    onPrimaryContainer: "#4A1F00",

    secondary: "#121212", // Black accent
    onSecondary: "#FFFFFF",
    secondaryContainer: "#E0E0E0",
    onSecondaryContainer: "#121212",

    tertiary: "#666666",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#EDEDED",
    onTertiaryContainer: "#2A2A2A",

    error: "#D14343",
    onError: "#FFFFFF",
    errorContainer: "#F3BDBD",
    onErrorContainer: "#5C1A1A",

    background: "#FFFFFF",
    onBackground: "#121212",

    surface: "#FFFFFF",
    onSurface: "#121212",
    surfaceVariant: "#F5F5F5",
    onSurfaceVariant: "#333333",

    outline: "#BDBDBD",
    shadow: "#000000",
    scrim: "#000000",

    surfaceDisabled: "rgba(18,18,18,0.12)",
    onSurfaceDisabled: "rgba(18,18,18,0.38)",
    backdrop: "rgba(0,0,0,0.4)",

    elevation: { ...MD3LightTheme.colors.elevation },
  },
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  roundness: 12,
  fonts,
  colors: {
    ...MD3DarkTheme.colors,

    // BRAND
    primary: "#F37021", // Same orange
    onPrimary: "#1A1A1A",
    primaryContainer: "#C95612",
    onPrimaryContainer: "#FFFFFF",

    secondary: "#FFFFFF",
    onSecondary: "#121212",
    secondaryContainer: "#2A2A2A",
    onSecondaryContainer: "#FFFFFF",

    tertiary: "#BDBDBD",
    onTertiary: "#121212",
    tertiaryContainer: "#3A3A3A",
    onTertiaryContainer: "#FFFFFF",

    error: "#B35C5C",
    onError: "#1F0D0D",
    errorContainer: "#8C3B3B",
    onErrorContainer: "#FFFFFF",

    background: "#121212",
    onBackground: "#FFFFFF",

    surface: "#1E1E1E",
    onSurface: "#FFFFFF",
    surfaceVariant: "#2A2A2A",
    onSurfaceVariant: "#E0E0E0",

    outline: "#5E5E5E",
    shadow: "#000000",
    scrim: "#000000",

    surfaceDisabled: "rgba(255,255,255,0.12)",
    onSurfaceDisabled: "rgba(255,255,255,0.38)",
    backdrop: "rgba(0,0,0,0.6)",

    elevation: { ...MD3DarkTheme.colors.elevation },
  },
};
