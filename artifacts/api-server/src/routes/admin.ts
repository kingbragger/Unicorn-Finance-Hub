import { Router, type IRouter } from "express";
import rateLimit from "express-rate-limit";
import { eq, count } from "drizzle-orm";
import { z } from "zod";
import { db, adminsTable } from "@workspace/db";
import { AdminLoginBody } from "@workspace/api-zod";
import { hashPassword, comparePassword, generateToken } from "../lib/auth";
import { requireAdmin } from "../middlewares/adminAuth";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many failed login attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

const SetupBody = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").regex(/[A-Z]/, "Must contain an uppercase letter").regex(/[0-9]/, "Must contain a number"),
});

router.post("/admin/setup", async (req, res): Promise<void> => {
  const [{ total }] = await db.select({ total: count() }).from(adminsTable);
  if (total > 0) {
    res.status(403).json({ error: "Admin account already exists. Setup is disabled." });
    return;
  }

  const parsed = SetupBody.safeParse(req.body);
  if (!parsed.success) {
    const firstError = parsed.error.errors[0];
    res.status(400).json({ error: firstError?.message ?? "Invalid input" });
    return;
  }

  const { email, password } = parsed.data;

  const passwordHash = await hashPassword(password);
  const [admin] = await db.insert(adminsTable).values({ email, passwordHash }).returning();

  logger.info({ email: admin.email }, "First admin account created via setup");

  const token = generateToken({ id: admin.id, email: admin.email });
  res.status(201).json({ token, user: { id: admin.id, email: admin.email, createdAt: admin.createdAt.toISOString() } });
});

router.post("/admin/login", loginLimiter, async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid credentials" });
    return;
  }

  const { email, password } = parsed.data;

  const [admin] = await db.select().from(adminsTable).where(eq(adminsTable.email, email));
  if (!admin) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  const valid = await comparePassword(password, admin.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  const token = generateToken({ id: admin.id, email: admin.email });

  res.json({
    token,
    user: { id: admin.id, email: admin.email, createdAt: admin.createdAt.toISOString() },
  });
});

router.post("/admin/logout", (_req, res): void => {
  res.json({ message: "Logged out successfully" });
});

router.get("/admin/me", requireAdmin, async (req, res): Promise<void> => {
  const adminUser = req.adminUser!;
  const [admin] = await db.select().from(adminsTable).where(eq(adminsTable.id, adminUser.id));
  if (!admin) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }

  res.json({ id: admin.id, email: admin.email, createdAt: admin.createdAt.toISOString() });
});

router.get("/admin/exists", async (_req, res): Promise<void> => {
  const [{ total }] = await db.select({ total: count() }).from(adminsTable);
  res.json({ exists: total > 0 });
});

export default router;
