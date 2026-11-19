
import { PrismaPromise } from "../../src/generated/prisma/client.js";
import fillAssets from "./asset.js";
import fillHistoricalData from "./historical_data.js";
import fillUsers from "./user.js";
import prisma from "./prismaClient.js";

async function main() {
    const seedingQueries: Array<() => PrismaPromise<any>> = [];

    fillAssets(seedingQueries);
    fillUsers(seedingQueries);
    await fillHistoricalData(seedingQueries);

    try {
        await prisma.$transaction(
            seedingQueries.map((fn) => fn())
        );

        console.log("Successfully seeded.");
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    } finally {
        await prisma.$disconnect();
    }
}

main().catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exitCode = 1;
});
