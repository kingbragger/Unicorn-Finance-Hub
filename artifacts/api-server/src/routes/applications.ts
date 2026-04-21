import { Router, type IRouter } from "express";
import { eq, desc, count, sum, sql } from "drizzle-orm";
import { db, applicationsTable } from "@workspace/db";
import {
  CreateApplicationBody,
  GetApplicationParams,
  DeleteApplicationParams,
  UpdateApplicationStatusParams,
  UpdateApplicationStatusBody,
  ListApplicationsQueryParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/applications", requireAdmin, async (req, res): Promise<void> => {
  const query = ListApplicationsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { status, page = 1, limit = 20 } = query.data;
  const offset = (page - 1) * limit;

  const baseQuery = db.select().from(applicationsTable);

  const applications = status
    ? await baseQuery
        .where(eq(applicationsTable.status, status))
        .orderBy(desc(applicationsTable.createdAt))
        .limit(limit)
        .offset(offset)
    : await baseQuery
        .orderBy(desc(applicationsTable.createdAt))
        .limit(limit)
        .offset(offset);

  const totalResult = status
    ? await db
        .select({ count: count() })
        .from(applicationsTable)
        .where(eq(applicationsTable.status, status))
    : await db.select({ count: count() }).from(applicationsTable);

  const total = totalResult[0]?.count ?? 0;

  res.json({
    applications: applications.map((a) => ({
      ...a,
      createdAt: a.createdAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    })),
    total,
    page,
    limit,
  });
});

router.post("/applications", async (req, res): Promise<void> => {
  const parsed = CreateApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { fullName, idNumber, phone, email, employmentStatus, monthlyIncome, loanAmount, loanPurpose } = parsed.data;

  const [application] = await db
    .insert(applicationsTable)
    .values({
      fullName,
      idNumber,
      phone,
      email,
      employmentStatus,
      monthlyIncome: Number(monthlyIncome),
      loanAmount: Number(loanAmount),
      loanPurpose,
      status: "pending",
    })
    .returning();

  res.status(201).json({
    ...application,
    createdAt: application.createdAt.toISOString(),
    updatedAt: application.updatedAt.toISOString(),
  });
});

router.get("/applications/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = GetApplicationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [application] = await db
    .select()
    .from(applicationsTable)
    .where(eq(applicationsTable.id, params.data.id));

  if (!application) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  res.json({
    ...application,
    createdAt: application.createdAt.toISOString(),
    updatedAt: application.updatedAt.toISOString(),
  });
});

router.delete("/applications/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteApplicationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(applicationsTable)
    .where(eq(applicationsTable.id, params.data.id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  res.sendStatus(204);
});

router.patch("/applications/:id/status", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateApplicationStatusParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateApplicationStatusBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const updateData: { status: string; notes?: string } = { status: body.data.status };
  if (body.data.notes !== undefined) {
    updateData.notes = body.data.notes;
  }

  const [updated] = await db
    .update(applicationsTable)
    .set(updateData)
    .where(eq(applicationsTable.id, params.data.id))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  res.json({
    ...updated,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  });
});

export default router;
