import { Router } from "express";
import schoolInfoRouter from "./school-info.js";
import galleryRouter from "./gallery.js";
import eventsRouter from "./events.js";
import studentsRouter from "./students.js";
import testimonialsRouter from "./testimonials.js";
import announcementsRouter from "./announcements.js";

const router = Router();

router.get("/healthz", (_req, res) => res.json({ status: "ok" }));
router.use(schoolInfoRouter);
router.use(galleryRouter);
router.use(eventsRouter);
router.use(studentsRouter);
router.use(testimonialsRouter);
router.use(announcementsRouter);

export default router;
