import { ReactNode } from "react";
import { ScrollView } from "react-native";

export function Page({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="w-full max-w-3xl self-center gap-5 px-5 pb-12 pt-3"
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}
