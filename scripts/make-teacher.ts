import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  const profiles = await db.profile.findMany();

  if (profiles.length === 0) {
    console.log("❌ No profiles found. Sign in to the app at least once first.");
    return;
  }

  console.log("\nAll profiles:");
  profiles.forEach((p, i) => {
    console.log(`  ${i + 1}. ${p.name} | ${p.email} | role: ${p.role}`);
  });

  // Promote ALL existing profiles to TEACHER (simple for dev).
  const updated = await db.profile.updateMany({
    data: { role: "TEACHER" },
  });

  console.log(`\n✅ Promoted ${updated.count} profile(s) to TEACHER.`);
  console.log("→ Refresh your browser. You should now see 'Teacher mode' button in the navbar.\n");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
