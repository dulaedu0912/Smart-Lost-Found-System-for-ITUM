import * as Haptics from "expo-haptics";
import { Chip as HeroChip } from "heroui-native";

export function Chip({
  label,
  selected,
  onPress,
  selectedColor = "accent",
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  selectedColor?: "accent" | "warning" | "success";
}) {
  return (
    <HeroChip
      accessibilityState={{ selected }}
      color={selected ? selectedColor : "default"}
      onPress={() => {
        void Haptics.selectionAsync();
        onPress();
      }}
      size="md"
      variant={selected ? "primary" : "secondary"}
    >
      <HeroChip.Label>{label}</HeroChip.Label>
    </HeroChip>
  );
}
