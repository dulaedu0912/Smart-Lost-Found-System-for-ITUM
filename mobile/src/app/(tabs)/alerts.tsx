import { router } from "expo-router";
import { Typography } from "heroui-native";
import { EmptyState } from "@/components/empty-state";
import { Hero } from "@/components/hero";
import { MatchCard } from "@/components/match-card";
import { Page } from "@/components/page";
import { useData } from "@/providers/data";
import { View } from "react-native";

export default function AlertsScreen() {
  const { listings, matches, loading, error } = useData();

  const leads = matches.flatMap((match) => {
    const listing = listings.find((item) => item.id === match.candidateId);
    return listing ? [{ match, listing }] : [];
  });

  return (
    <Page>
      <Hero
        eyebrow="Your reports"
        subtitle="Suggestions are ranked by item, campus zone, date, and description."
        title="Possible matches"
      />
      {leads.length > 0 ? (
        <Typography color="muted" type="body-sm">
          {leads.length} {leads.length === 1 ? "report may match" : "reports may match"} yours
        </Typography>
      ) : null}
      {leads.length === 0 ? (
        <EmptyState
          message={
            loading
              ? "Looking for campus reports that match yours…"
              : error || "When a similar item is reported, you’ll find it here."
          }
          title={loading ? "Checking for matches" : error ? "Matches unavailable" : "No matches yet"}
        />
      ) : (
        <View className="gap-2">
          {leads.map(({ match, listing }) => (
            <MatchCard
              key={match.id}
              listing={listing}
              match={match}
              onPress={() =>
                router.push({ pathname: "/listing/[id]", params: { id: listing.id } })
              }
            />
          ))}
        </View>
      )}
    </Page>
  );
}
