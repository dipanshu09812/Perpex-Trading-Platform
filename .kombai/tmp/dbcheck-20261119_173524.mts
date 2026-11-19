import { PrismaClient } from "../../backend/src/generated/prisma/client.js";

const prisma = new PrismaClient();

async function main() {
	const [assets, users, orders, trades, positions, candles, mk] = await Promise.all([
		prisma.asset.count(),
		prisma.user.count(),
		prisma.order.count(),
		prisma.trade.count(),
		prisma.position.count(),
		prisma.historical_Data.count(),
		prisma.user.findUnique({ where: { id: "MARKET_MAKER" }, select: { id: true, name: true } }),
	]);
	console.log(JSON.stringify({ assets, users, orders, trades, positions, candles, marketMaker: mk }, null, 2));

	const perResolution = await prisma.historical_Data.groupBy({
		by: ["resolution"],
		_count: { _all: true },
	});
	console.log("candles by resolution:", JSON.stringify(perResolution));

	const latest = await prisma.historical_Data.findFirst({ orderBy: { timestamp: "desc" }, select: { timestamp: true, resolution: true } });
	console.log("latest candle:", latest);

	const userRows = await prisma.user.findMany({ select: { id: true, name: true, username: true, usdc: true } });
	console.log("users:", JSON.stringify(userRows));

	await prisma.$disconnect();
}

main().catch(async (e) => {
	console.error("DB CHECK FAILED:", e);
	await prisma.$disconnect();
	process.exitCode = 1;
});
