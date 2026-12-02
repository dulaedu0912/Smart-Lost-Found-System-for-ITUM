import { router } from "expo-router";
import { Avatar, Card, ListGroup, Separator, Typography } from "heroui-native";
import { Fragment } from "react";
import { View } from "react-native";
import { Button } from "@/components/button";
import { Hero } from "@/components/hero";
import { KindBadge } from "@/components/kind-badge";
import { Page } from "@/components/page";
import { formatDate, initials } from "@/format";
import { useAuth } from "@/providers/auth";
import { useData } from "@/providers/data";

export default function ProfileScreen() {
  const { user, signOutUser } = useAuth();
  const { listings, matches } = useData();

  const mine = listings.filter((listing) => listing.ownerId === user?.id);
  const active = mine.filter((listing) => listing.status === "ACTIVE");

  return (
    <Page>
      <Hero
        eyebrow="Campus account"
        subtitle="Track your reports and any suggested matches."
        title="Your profile"
      />
      <Card className="flex-row items-center gap-4 rounded-3xl p-4">
        <Avatar color="accent" size="lg" variant="soft">
          <Avatar.Fallback>{initials(user?.displayName ?? "Campus user")}</Avatar.Fallback>
        </Avatar>
        <View className="min-w-0 flex-1 gap-1">
          <Typography numberOfLines={1} type="h5" weight="semibold">
            {user?.displayName ?? "Campus user"}
          </Typography>
          <Typography color="muted" selectable type="body-sm">
            {user?.email}
          </Typography>
        </View>
      </Card>

      <Card className="flex-row items-center rounded-3xl px-5 py-4">
        <View className="flex-1 items-center gap-1">
          <Typography type="h3" weight="bold">
            {active.length}
          </Typography>
          <Typography color="muted" type="body-sm" weight="medium">
            Active reports
          </Typography>
        </View>
        <View className="h-10 w-px bg-separator" />
        <View className="flex-1 items-center gap-1">
          <Typography type="h3" weight="bold">
            {matches.length}
          </Typography>
          <Typography color="muted" type="body-sm" weight="medium">
            Matches
          </Typography>
        </View>
      </Card>

      <Typography className="pt-1" type="h5">
        Your reports
      </Typography>
      {mine.length === 0 ? (
        <Card>
          <Typography color="muted" type="body-sm">
            Reports you publish will show up here.
          </Typography>
        </Card>
      ) : (
        <ListGroup>
          {mine.map((listing, index) => (
            <Fragment key={listing.id}>
              {index > 0 ? <Separator className="ml-4" /> : null}
              <ListGroup.Item
                onPress={() =>
                  router.push({ pathname: "/listing/[id]", params: { id: listing.id } })
                }
              >
                <ListGroup.ItemContent>
                  <ListGroup.ItemTitle numberOfLines={1}>{listing.title}</ListGroup.ItemTitle>
                  <ListGroup.ItemDescription>
                    {formatDate(listing.date)} · {listing.status}
                  </ListGroup.ItemDescription>
                </ListGroup.ItemContent>
                <ListGroup.ItemSuffix>
                  <KindBadge kind={listing.kind} />
                </ListGroup.ItemSuffix>
              </ListGroup.Item>
            </Fragment>
          ))}
        </ListGroup>
      )}

      <Button label="Sign out" onPress={() => void signOutUser()} variant="secondary" />
    </Page>
  );
}
