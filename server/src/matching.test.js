import test from "node:test";
import assert from "node:assert/strict";
import { calculateMatchScore, findMatches } from "./matching.js";
import { createAccessToken, hashPassword, readAccessToken, verifyPassword } from "./auth.js";

const lostCalculator = {
  id: "lost",
  kind: "LOST",
  category: "Scientific calculator",
  zone: "Division of IT",
  date: "2026-11-16",
  colour: "Black",
  title: "Casio calculator",
  description: "Black Casio with a scratch near the display",
  status: "ACTIVE",
};

const foundCalculator = {
  ...lostCalculator,
  id: "found",
  kind: "FOUND",
  zone: "Laboratories",
  title: "Calculator found in lab",
};

test("scores a strong opposing listing above the configured threshold", () => {
  const score = calculateMatchScore(lostCalculator, foundCalculator);
  assert.ok(score > 0.6);
  assert.equal(calculateMatchScore(lostCalculator, { ...foundCalculator, kind: "LOST" }), 0);
});
test("returns opposing active matches ranked by score", () => {
  const matches = findMatches(lostCalculator, [
    lostCalculator,
    foundCalculator,
    { ...foundCalculator, id: "weak", category: "Umbrella", title: "Umbrella", description: "Red umbrella" },
  ]);
  assert.deepEqual(matches.map((match) => match.candidateId), ["found"]);
});

test("hashes passwords and rejects tampered access tokens", async () => {
  const stored = await hashPassword("strong-pass-123");
  assert.equal(await verifyPassword("strong-pass-123", stored), true);
  assert.equal(await verifyPassword("wrong-password", stored), false);

  const token = createAccessToken("user-1", "test-secret");
  assert.equal(readAccessToken(token, "test-secret")?.sub, "user-1");
  assert.equal(readAccessToken(`${token}tampered`, "test-secret"), null);
});
