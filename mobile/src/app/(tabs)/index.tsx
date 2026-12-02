import { router } from "expo-router";
import { useThemeColor, Typography } from "heroui-native";
import { useState } from "react";
import { FlatList, RefreshControl, ScrollView, View } from "react-native";
import { Chip } from "@/components/chip";
import { EmptyState } from "@/components/empty-state";
import { ListingCard } from "@/components/listing-card";
import { TextField } from "@/components/text-field";
import { Listing } from "@/domain";
import { useData } from "@/providers/data";

const filters = ["ALL", "LOST", "FOUND"] as const;

export default function BrowseScreen() {
  const { listings, loading, error, refresh } = useData();
  const [filter, setFilter] = useState<(typeof filters)[number]>("ALL");
  const [search, setSearch] = useState("");
  const accent = useThemeColor("accent");
  const query = search.trim().toLowerCase();
  const activeListings = listings.filter((listing) => listing.status === "ACTIVE");
  const lostCount = activeListings.filter((listing) => listing.kind === "LOST").length;
  const foundCount = activeListings.filter((listing) => listing.kind === "FOUND").length;
  const visible = listings.filter((listing) => {
    if (filter !== "ALL" && listing.kind !== filter) return false;
    if (!query) return true;
    return [listing.title, listing.category, listing.zone, listing.description]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  function open(listing: Listing) {
    router.push({ pathname: "/listing/[id]", params: { id: listing.id } });
  }

  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="w-full max-w-3xl self-center px-5 pb-12"
      contentInsetAdjustmentBehavior="automatic"
      data={visible}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl
          onRefresh={() => void refresh()}
          refreshing={loading}
          tintColor={accent}
        />
      }
      ListHeaderComponent={
        <View className="gap-5 pb-5 pt-4">
          <View className="gap-2">
            <Typography className="uppercase tracking-widest text-accent" type="body-xs" weight="bold">
              University of Moratuwa
            </Typography>
            <Typography type="h1" weight="bold">
              Campus lost &amp; found
            </Typography>
            <Typography color="muted" type="body">
              Find a report or help an item find its way home.
            </Typography>
          </View>

          <View className="flex-row items-center gap-4 border-y border-separator py-3">
            <View className="flex-row items-baseline gap-1.5">
              <Typography type="h5" weight="bold">{lostCount}</Typography>
              <Typography color="muted" type="body-sm">lost</Typography>
            </View>
            <View className="h-5 w-px bg-separator" />
            <View className="flex-row items-baseline gap-1.5">
              <Typography type="h5" weight="bold">{foundCount}</Typography>
              <Typography color="muted" type="body-sm">found</Typography>
            </View>
            <Typography className="ml-auto" color="muted" type="body-xs">
              Active reports
            </Typography>
          </View>

          <View>
            <TextField
              autoCapitalize="none"
              autoCorrect={false}
              label="Search reports"
              onChangeText={setSearch}
              placeholder="Item, category or location"
              returnKeyType="search"
              value={search}
            />
          </View>

          <View className="flex-row items-center gap-3">
            <ScrollView
              className="flex-1"
              contentContainerClassName="gap-2"
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {filters.map((value) => (
                <Chip
                  key={value}
                  label={value === "ALL" ? "All" : value === "LOST" ? "Lost" : "Found"}
                  onPress={() => setFilter(value)}
                  selected={filter === value}
                />
              ))}
            </ScrollView>
            <Typography className="self-center" color="muted" type="body-xs" weight="semibold">
              {visible.length} {visible.length === 1 ? "report" : "reports"}
            </Typography>
          </View>

          <View className="flex-row items-center justify-between">
            <Typography type="h5" weight="bold">
              Recent reports
            </Typography>
            <Typography color="muted" type="body-xs">
              Newest first
            </Typography>
          </View>
        </View>
      }
      renderItem={({ item }) => <ListingCard listing={item} onPress={() => open(item)} />}
      ItemSeparatorComponent={() => <View className="h-3" />}
      ListEmptyComponent={
        loading ? (
          <Typography accessibilityRole="progressbar" align="center" color="muted" className="py-8" type="body-sm">
            Loading the latest campus reports…
          </Typography>
        ) : error ? (
          <EmptyState message={error} title="Could not load reports" />
        ) : query ? (
          <EmptyState
            message="Try a different item, category or campus location."
            title="No matching reports"
          />
        ) : (
          <EmptyState
            message="Try another filter, or report the item you lost or found."
            title="Nothing here yet"
          />
        )
      }
    />
  );
}
