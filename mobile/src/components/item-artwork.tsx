import { useThemeColor } from "heroui-native";
import { Image, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

type ArtworkPalette = {
  accent: string;
  accentForeground: string;
  accentSoft: string;
  border: string;
  foreground: string;
  muted: string;
  surface: string;
  surfaceTertiary: string;
};

function CategoryArtwork({
  category,
  colors,
}: {
  category: string;
  colors: ArtworkPalette;
}) {
  switch (category) {
    case "Student ID card":
      return (
        <>
          <Rect x="37" y="34" width="86" height="92" rx="9" fill={colors.surface} stroke={colors.border} strokeWidth="2" />
          <Path d="M46 34h68a9 9 0 0 1 9 9v12H37V43a9 9 0 0 1 9-9Z" fill={colors.accent} />
          <Circle cx="59" cy="75" r="11" fill={colors.surfaceTertiary} />
          <Path d="M45 99c2-10 26-10 28 0v5H45Z" fill={colors.accentSoft} />
          <Rect x="81" y="68" width="30" height="5" rx="2.5" fill={colors.surfaceTertiary} />
          <Rect x="81" y="78" width="24" height="4" rx="2" fill={colors.border} />
          <Rect x="81" y="87" width="27" height="4" rx="2" fill={colors.border} />
          <Path d="M46 112h3v7h-3zm6 0h2v7h-2zm5 0h4v7h-4zm7 0h2v7h-2zm5 0h3v7h-3zm6 0h2v7h-2zm5 0h4v7h-4z" fill={colors.muted} />
        </>
      );
    case "Scientific calculator":
      return (
        <>
          <Rect x="42" y="22" width="76" height="116" rx="12" fill={colors.foreground} />
          <Rect x="51" y="33" width="58" height="24" rx="4" fill={colors.surfaceTertiary} />
          <Rect x="57" y="40" width="19" height="3" rx="1.5" fill={colors.accent} />
          {Array.from({ length: 12 }, (_, index) => (
            <Circle
              key={index}
              cx={58 + (index % 3) * 22}
              cy={74 + Math.floor(index / 3) * 14}
              r="5"
              fill={index === 11 ? colors.accent : colors.surfaceTertiary}
            />
          ))}
        </>
      );
    case "Water bottle":
      return (
        <>
          <Rect x="68" y="28" width="24" height="18" rx="5" fill={colors.accent} />
          <Path
            d="M65 45h30v12l8 9v48a14 14 0 0 1-14 14H71a14 14 0 0 1-14-14V66l8-9Z"
            fill={colors.accentSoft}
            stroke={colors.accent}
            strokeWidth="2"
          />
          <Path d="M66 86h28v6H66z" fill={colors.accent} />
          <Path d="M67 68v12" stroke={colors.surface} strokeLinecap="round" strokeWidth="3" />
        </>
      );
    case "Earphones":
      return (
        <>
          <Path d="M48 61V52a14 14 0 0 1 28 0v9H64v-9a2 2 0 0 0-4 0v9Z" fill={colors.accent} />
          <Rect x="57" y="59" width="10" height="20" rx="5" fill={colors.accent} />
          <Path d="M84 61V52a14 14 0 0 1 28 0v9H100v-9a2 2 0 0 0-4 0v9Z" fill={colors.foreground} />
          <Rect x="93" y="59" width="10" height="20" rx="5" fill={colors.foreground} />
          <Rect x="37" y="94" width="86" height="36" rx="16" fill={colors.surface} stroke={colors.border} strokeWidth="2" />
          <Path d="M38 108h84" stroke={colors.border} strokeWidth="2" />
          <Circle cx="80" cy="113" r="2" fill={colors.muted} />
        </>
      );
    case "Umbrella":
      return (
        <>
          <Path
            d="M25 81c3-27 26-47 55-47s52 20 55 47c-9-8-19-8-27 0-9-8-19-8-28 0-9-8-19-8-28 0-8-8-18-8-27 0Z"
            fill={colors.accent}
            stroke={colors.accent}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <Path d="M80 36v39M52 44l16 34m40-34L92 78" stroke={colors.accentForeground} strokeWidth="2" />
          <Path d="M80 79v46a10 10 0 0 1-20 0" fill="none" stroke={colors.accent} strokeLinecap="round" strokeWidth="5" />
          <Path d="M80 80v38" stroke={colors.muted} strokeWidth="2" />
        </>
      );
    case "USB drive":
      return (
        <>
          <Rect x="34" y="56" width="84" height="48" rx="11" fill={colors.foreground} />
          <Rect x="109" y="66" width="19" height="28" rx="3" fill={colors.surfaceTertiary} />
          <Rect x="120" y="71" width="4" height="7" rx="1" fill={colors.muted} />
          <Rect x="120" y="82" width="4" height="7" rx="1" fill={colors.muted} />
          <Circle cx="52" cy="80" r="4" fill={colors.accent} />
          <Path d="M64 72h29M64 81h21M64 90h25" stroke={colors.surfaceTertiary} strokeLinecap="round" strokeWidth="3" />
        </>
      );
    case "Spectacles":
      return (
        <>
          <Rect x="25" y="56" width="49" height="42" rx="15" fill={colors.surface} stroke={colors.foreground} strokeWidth="4" />
          <Rect x="86" y="56" width="49" height="42" rx="15" fill={colors.surface} stroke={colors.foreground} strokeWidth="4" />
          <Path d="M74 69c4-5 8-5 12 0M25 64l-9-5M135 64l9-5" fill="none" stroke={colors.accent} strokeLinecap="round" strokeWidth="4" />
          <Path d="M32 64h34M93 64h34" stroke={colors.accentSoft} strokeLinecap="round" strokeWidth="3" />
        </>
      );
    default:
      return (
        <>
          <Rect x="47" y="38" width="66" height="84" rx="10" fill={colors.surface} stroke={colors.border} strokeWidth="2" />
          <Circle cx="80" cy="70" r="15" fill={colors.accentSoft} />
          <Path d="M64 100h32" stroke={colors.border} strokeLinecap="round" strokeWidth="5" />
        </>
      );
  }
}

export function ItemArtwork({
  category,
  photoUrl,
  className,
}: {
  category: string;
  photoUrl?: string;
  className: string;
}) {
  const [
    surface,
    surfaceSecondary,
    surfaceTertiary,
    foreground,
    muted,
    border,
    accent,
    accentForeground,
    accentSoft,
  ] = useThemeColor([
    "surface",
    "surface-secondary",
    "surface-tertiary",
    "foreground",
    "muted",
    "border",
    "accent",
    "accent-foreground",
    "accent-soft",
  ]);
  const colors = {
    surface,
    surfaceTertiary,
    foreground,
    muted,
    border,
    accent,
    accentForeground,
    accentSoft,
  };

  if (photoUrl) {
    return (
      <Image
        accessibilityLabel={`${category} report photo`}
        className={className}
        resizeMode="cover"
        source={{ uri: photoUrl }}
      />
    );
  }

  return (
    <View
      accessible
      accessibilityLabel={`${category} illustration`}
      accessibilityRole="image"
      className={`overflow-hidden bg-surface-secondary ${className}`}
    >
      <Svg height="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 160 160" width="100%">
        <Rect fill={surfaceSecondary} height="160" width="160" />
        <Circle cx="80" cy="80" fill={surface} r="59" />
        <CategoryArtwork category={category} colors={colors} />
      </Svg>
    </View>
  );
}
