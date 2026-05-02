import { Router } from "express";
import { db, announcementsTable } from "@workspace/db";
import { CreateAnnouncementBody, UpdateAnnouncementBody, UpdateAnnouncementParams, DeleteAnnouncementParams } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/announcements", async (_req, res) => {
  const rows = await db.select().from(announcementsTable).orderBy(announcementsTable.createdAt);
  return res.json(rows);
});

router.post("/announcements", async (req, res) => {
  const parsed = CreateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(announcementsTable).values(parsed.data).returning();
  return res.status(201).json(inserted[0]);
});

router.put("/announcements/:id", async (req, res) => {
  const params = UpdateAnnouncementParams.safeParse({ id: Number(req.params.id) });
  const body = UpdateAnnouncementBody.safeParse(req.body);
  if (!params.success || !body.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(announcementsTable).set(body.data).where(eq(announcementsTable.id, params.data.id)).returning();
  if (!updated.length) return res.status(404).json({ error: "Not found" });
  return res.json(updated[0]);
});

router.delete("/announcements/:id", async (req, res) => {
  const params = DeleteAnnouncementParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid input" });
  await db.delete(announcementsTable).where(eq(announcementsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
