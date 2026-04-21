import { Router, type IRouter } from "express";
import { eq, count, sum, desc, gt } from "drizzle-orm";
import { db, applicationsTable, contactMessagesTable } from "@workspace/db";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/stats/dashboard", requireAdmin, async (_req, res): Promise<void> => {
  const [totalResult] = await db.select({ count: count() }).from(applicationsTable);
  const [pendingResult] = await db
    .select({ count: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "pending"));
  const [approvedResult] = await db
    .select({ count: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "approved"));
  const [rejectedResult] = await db
    .select({ count: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "rejected"));
  const [loanSumResult] = await db
    .select({ total: sum(applicationsTable.loanAmount) })
    .from(applicationsTable);
  const [messagesResult] = await db.select({ count: count() }).from(contactMessagesTable);

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const [recentResult] = await db
    .select({ count: count() })
    .from(applicationsTable)
    .where(gt(applicationsTable.createdAt, sevenDaysAgo));

  res.json({
    totalApplications: totalResult?.count ?? 0,
    pendingApplications: pendingResult?.count ?? 0,
    approvedApplications: approvedResult?.count ?? 0,
    rejectedApplications: rejectedResult?.count ?? 0,
    totalLoanAmount: Number(loanSumResult?.total ?? 0),
    totalMessages: messagesResult?.count ?? 0,
    recentApplicationsCount: recentResult?.count ?? 0,
  });
});

router.get("/stats/applications-by-status", requireAdmin, async (_req, res): Promise<void> => {
  const statuses = ["pending", "approved", "rejected"];
  const results = await Promise.all(
    statuses.map(async (status) => {
      const [result] = await db
        .select({ count: count() })
        .from(applicationsTable)
        .where(eq(applicationsTable.status, status));
      return { status, count: result?.count ?? 0 };
    }),
  );

  res.json(results);
});

router.get("/stats/recent-activity", requireAdmin, async (_req, res): Promise<void> => {
  const recentApplications = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.createdAt))
    .limit(5);

  const recentMessages = await db
    .select()
    .from(contactMessagesTable)
    .orderBy(desc(contactMessagesTable.createdAt))
    .limit(3);

  const activities = [
    ...recentApplications.map((app) => ({
      id: app.id,
      type: "application" as const,
      description: `New loan application from ${app.fullName} for $${app.loanAmount.toLocaleString()}`,
      timestamp: app.createdAt.toISOString(),
      status: app.status,
    })),
    ...recentMessages.map((msg) => ({
      id: msg.id + 10000,
      type: "contact" as const,
      description: `Contact message from ${msg.name}`,
      timestamp: msg.createdAt.toISOString(),
      status: null,
    })),
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  res.json(activities.slice(0, 10));
});

export default router;
