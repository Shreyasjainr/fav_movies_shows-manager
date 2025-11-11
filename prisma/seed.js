/**
 * Seed script for Prisma. Run with: node prisma/seed.js
 * Make sure you have run `prisma generate` and database migrations.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.entry.deleteMany();

  const samples = [
    {
      title: "Inception",
      type: "Movie",
      director: "Christopher Nolan",
      budget: 160000000,
      location: "Los Angeles",
      duration: 148,
      year: 2010
    },
    {
      title: "The Matrix",
      type: "Movie",
      director: "Lana Wachowski & Lilly Wachowski",
      budget: 63000000,
      location: "Sydney",
      duration: 136,
      year: 1999
    },
    {
      title: "Breaking Bad",
      type: "TV Show",
      director: "Vince Gilligan",
      budget: 3000000,
      location: "Albuquerque",
      duration: 47,
      year: 2008
    },
    {
      title: "Stranger Things",
      type: "TV Show",
      director: "The Duffer Brothers",
      budget: 6000000,
      location: "Atlanta",
      duration: 50,
      year: 2016
    }
  ];

  for (const s of samples) {
    await prisma.entry.create({ data: s });
  }

  console.log("Seeded sample entries");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
