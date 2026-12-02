import test from "node:test";
import assert from "node:assert/strict";
import { finalizeDirectClaim } from "./claims.js";

function createPrismaMock() {
  const state = {
    listing: { id: "listing-1", userId: "reporter-1", title: "Blue backpack", status: "ACTIVE" },
    matches: [
      { id: "match-1", lostListingId: "listing-1", foundListingId: "listing-2", status: "PENDING" },
    ],
    claims: [],
    notifications: [],
  };
  const transaction = {
    listings: {
      async updateMany({ where, data }) {
        if (state.listing.id !== where.id || state.listing.status !== where.status) return { count: 0 };
        Object.assign(state.listing, data);
        return { count: 1 };
      },
    },
    matches: {
      async updateMany({ where, data }) {
        const related = state.matches.filter((match) =>
          match.status === where.status
          && where.OR.some((condition) =>
            condition.lostListingId === match.lostListingId
            || condition.foundListingId === match.foundListingId,
          ),
        );
        for (const match of related) Object.assign(match, data);
        return { count: related.length };
      },
    },
    claims: {
      async create({ data }) {
        state.claims.push(data);
        return data;
      },
    },
    notifications: {
      async create({ data }) {
        state.notifications.push(data);
        return data;
      },
    },
  };

  return { state, ...transaction };
}

test("claims directly with private detail without an algorithm match", async () => {
  const prisma = createPrismaMock();

  assert.equal(await finalizeDirectClaim(prisma, prisma.state.listing, "claimant-1"), true);
  assert.equal(prisma.state.listing.status, "CLAIMED");
  assert.equal(prisma.state.claims[0].matchId, null);
  assert.equal(prisma.state.matches[0].status, "EXPIRED");
  assert.equal(prisma.state.notifications.length, 2);
  assert.equal(await finalizeDirectClaim(prisma, prisma.state.listing, "claimant-2"), false);
  assert.equal(prisma.state.claims.length, 1);
});
