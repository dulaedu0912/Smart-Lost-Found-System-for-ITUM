export async function softDeleteListing(prisma, listingId, userId) {
  const result = await prisma.listings.updateMany({
    where: {
      id: listingId,
      userId,
      status: { not: "DELETED" },
    },
    data: {
      status: "DELETED",
      updatedAt: new Date(),
    },
  });

  return result.count === 1;
}
