import { Router } from "express";
import { db, eventsTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import { CreateEventBody, UpdateEventBody, UpdateEventParams, DeleteEventParams } from "@workspace/api-zod";

const router = Router();

router.get("/events", async (req, res) => {
  const rows = await db.select().from(eventsTable).orderBy(asc(eventsTable.id));
  return res.json(rows);
});

router.post("/events", async (req, res) => {
  const parsed = CreateEventBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(eventsTable).values({
    title: parsed.data.title,
    dateStr: parsed.data.dateStr,
    description: parsed.data.description ?? null,
    location: parsed.data.location ?? null,
    status: parsed.data.status,
  }).returning();
  return res.status(201).json(inserted[0]);
});

router.put("/events/:id", async (req, res) => {
  const params = UpdateEventParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  const parsed = UpdateEventBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(eventsTable).set({
    title: parsed.data.title,
    dateStr: parsed.data.dateStr,
    description: parsed.data.description ?? null,
    location: parsed.data.location ?? null,
    status: parsed.data.status,
  }).where(eq(eventsTable.id, params.data.id)).returning();
  if (updated.length === 0) return res.status(404).json({ error: "Not found" });
  return res.json(updated[0]);
});

router.delete("/events/:id", async (req, res) => {
  const params = DeleteEventParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  await db.delete(eventsTable).where(eq(eventsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
