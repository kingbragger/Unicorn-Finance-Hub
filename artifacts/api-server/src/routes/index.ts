import { Router, type IRouter } from "express";
import healthRouter from "./health";
import applicationsRouter from "./applications";
import contactRouter from "./contact";
import adminRouter from "./admin";
import statsRouter from "./stats";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(applicationsRouter);
router.use(contactRouter);
router.use(adminRouter);
router.use(statsRouter);

export default router;
