import { Card, PressableFeedback, Typography } from "heroui-native";
import { View } from "react-native";
import { Listing } from "@/domain";
import { formatDate } from "@/format";
import { ItemArtwork } from "./item-artwork";
import { KindBadge, StatusBadge } from "./kind-badge";

export function ListingCard({
  listing,
  onPress,
}: {
  listing: Listing;
  onPress: () => void;
}) {
  const lost = listing.kind === "LOST";

  return (
    <PressableFeedback
      accessibilityLabel={`${lost ? "Lost" : "Found"} ${listing.title}`}
      accessibilityRole="button"
      onPress={onPress}
    >
      <Card className="flex-row items-center gap-4 rounded-3xl p-4">
        <ItemArtwork
          category={listing.category}
          className="h-20 w-20 shrink-0 rounded-2xl"
          photoUrl={listing.photoUrl}
        />
        <View className="min-w-0 flex-1 gap-2">
          <View className="gap-1">
            <View className="flex-row items-start gap-2">
              <Typography className="min-w-0 flex-1" numberOfLines={2} type="h6" weight="semibold">
                {listing.title}
              </Typography>
              <KindBadge kind={listing.kind} />
            </View>
            <Typography color="muted" numberOfLines={1} type="body-sm" weight="medium">
              {listing.category} · {listing.zone}
            </Typography>
          </View>
          <Typography color="muted" numberOfLines={2} type="body-sm">
            {listing.description}
          </Typography>
          <View className="flex-row items-center justify-between gap-2">
            <Typography className="flex-1" color="muted" type="body-xs">
              {formatDate(listing.date)}
            </Typography>
            <StatusBadge status={listing.status} />
          </View>
        </View>
      </Card>
      <PressableFeedback.Highlight className="rounded-3xl" />
    </PressableFeedback>
  );
}
