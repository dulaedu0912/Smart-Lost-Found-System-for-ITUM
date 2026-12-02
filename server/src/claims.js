import { randomUUID } from "node:crypto";

export async function finalizeDirectClaim(transaction, listing, claimantId) {
  const updatedListing = await transaction.listings.updateMany({
    where: { id: listing.id, status: "ACTIVE" },
    data: { status: "CLAIMED", updatedAt: new Date() },
  });
  if (updatedListing.count !== 1) return false;

  await transaction.claims.create({
    data: {
      id: randomUUID(),
      matchId: null,
      claimantId,
      listingId: listing.id,
      status: "VERIFIED",
      resolvedAt: new Date(),
    },
  });
  await transaction.matches.updateMany({
    where: {
      status: "PENDING",
      OR: [{ lostListingId: listing.id }, { foundListingId: listing.id }],
    },
    data: { status: "EXPIRED", updatedAt: new Date() },
  });

  const recipientIds = new Set([listing.userId, claimantId]);
  await Promise.all([...recipientIds].map((userId) =>
    transaction.notifications.create({
      data: {
        id: randomUUID(),
        userId,
        type: "CLAIM_VERIFIED",
        title: "Item claim verified",
        message: `A claim for "${listing.title}" was verified`,
        data: { listingId: listing.id },
      },
    }),
  ));

  return true;
}
