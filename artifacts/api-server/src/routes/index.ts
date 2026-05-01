import { Router, type IRouter } from "express";
import healthRouter from "./health";
import schoolInfoRouter from "./school-info";
import galleryRouter from "./gallery";
import eventsRouter from "./events";
import studentsRouter from "./students";
import testimonialsRouter from "./testimonials";
import announcementsRouter from "./announcements";

const router: IRouter = Router();

router.use(healthRouter);
router.use(schoolInfoRouter);
router.use(galleryRouter);
router.use(eventsRouter);
router.use(studentsRouter);
router.use(testimonialsRouter);
router.use(announcementsRouter);

export default router;
