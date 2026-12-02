import test from "node:test";
import assert from "node:assert/strict";
import { softDeleteListing } from "./listings.js";

function createPrismaMock(records) {
  return {
    listings: {
      async updateMany({ where, data }) {
        const record = records.find((item) =>
          item.id === where.id
          && item.userId === where.userId
          && item.status !== where.status.not,
        );
        if (!record) return { count: 0 };
        Object.assign(record, data);
        return { count: 1 };
      },
    },
  };
}

test("soft-deletes a report only for its owner", async () => {
  const records = [{ id: "listing-1", userId: "owner-1", status: "ACTIVE" }];
  const prisma = createPrismaMock(records);

  assert.equal(await softDeleteListing(prisma, "listing-1", "other-user"), false);
  assert.equal(records[0].status, "ACTIVE");
  assert.equal(await softDeleteListing(prisma, "listing-1", "owner-1"), true);
  assert.equal(records[0].status, "DELETED");
  assert.equal(await softDeleteListing(prisma, "listing-1", "owner-1"), false);
});
