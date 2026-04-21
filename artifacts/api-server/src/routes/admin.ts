import { Router, type IRouter } from "express";
import rateLimit from "express-rate-limit";
import { eq } from "drizzle-orm";
import { db, adminsTable } from "@workspace/db";
import { AdminLoginBody } from "@workspace/api-zod";
import { hashPassword, comparePassword, generateToken } from "../lib/auth";
import { requireAdmin } from "../middlewares/adminAuth";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many failed login attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

async function ensureDefaultAdmin(): Promise<void> {
  const existing = await db.select().from(adminsTable).where(eq(adminsTable.email, "admin@unicornfinancial.com"));
  if (existing.length === 0) {
    const passwordHash = await hashPassword("Admin@123456");
    await db.insert(adminsTable).values({
      email: "admin@unicornfinancial.com",
      passwordHash,
    });
    logger.info("Default admin user created");
  }
}

ensureDefaultAdmin().catch((err) => logger.error({ err }, "Failed to ensure default admin"));

router.post("/admin/login", loginLimiter, async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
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
    user: {
      id: admin.id,
      email: admin.email,
      createdAt: admin.createdAt.toISOString(),
    },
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

  res.json({
    id: admin.id,
    email: admin.email,
    createdAt: admin.createdAt.toISOString(),
  });
});

export default router;
