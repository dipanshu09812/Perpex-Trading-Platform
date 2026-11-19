import { PrismaClient } from "../../backend/src/generated/prisma/client.js";

const prisma = new PrismaClient();

async function main() {
	const byStatus = await prisma.order.groupBy({ by: ["status"], _count: { _all: true } });
	console.log("orders by status:", JSON.stringify(byStatus));

	const open = await prisma.order.findMany({
		where: { status: "OPEN" },
		select: { assetId: true, side: true, price: true, quantity: true, createdAt: true },
		orderBy: { createdAt: "desc" },
		take: 8,
	});
	console.log("newest open orders:", JSON.stringify(open, null, 2));

	const openAgg = await prisma.order.groupBy({
		by: ["assetId", "side"],
		where: { status: "OPEN" },
		_count: { _all: true },
	});
	console.log("open by asset/side:", JSON.stringify(openAgg));

	const oldestOpen = await prisma.order.findFirst({ where: { status: "OPEN" }, orderBy: { createdAt: "asc" }, select: { createdAt: true } });
	console.log("oldest open order:", oldestOpen);

	const assets = await prisma.asset.findMany({ select: { id: true, symbol: true } });
	console.log("assets:", JSON.stringify(assets));

	await prisma.$disconnect();
}

main().catch(async (e) => {
	console.error("DB CHECK FAILED:", e);
	await prisma.$disconnect();
	process.exitCode = 1;
});
