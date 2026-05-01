import { Router } from "express";
import { db, announcementsTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { CreateAnnouncementBody, UpdateAnnouncementBody, UpdateAnnouncementParams, DeleteAnnouncementParams } from "@workspace/api-zod";

const router = Router();

router.get("/announcements", async (req, res) => {
  const rows = await db.select().from(announcementsTable).orderBy(desc(announcementsTable.createdAt));
  return res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/announcements", async (req, res) => {
  const parsed = CreateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(announcementsTable).values({
    title: parsed.data.title,
    content: parsed.data.content,
  }).returning();
  const row = inserted[0];
  return res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/announcements/:id", async (req, res) => {
  const params = UpdateAnnouncementParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  const parsed = UpdateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(announcementsTable).set({
    title: parsed.data.title,
    content: parsed.data.content,
  }).where(eq(announcementsTable.id, params.data.id)).returning();
  if (updated.length === 0) return res.status(404).json({ error: "Not found" });
  const row = updated[0];
  return res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/announcements/:id", async (req, res) => {
  const params = DeleteAnnouncementParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  await db.delete(announcementsTable).where(eq(announcementsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
