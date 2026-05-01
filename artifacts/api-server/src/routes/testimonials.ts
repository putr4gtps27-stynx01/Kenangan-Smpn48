import { Router } from "express";
import { db, testimonialsTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import { CreateTestimonialBody, UpdateTestimonialBody, UpdateTestimonialParams, DeleteTestimonialParams } from "@workspace/api-zod";

const router = Router();

router.get("/testimonials", async (req, res) => {
  const rows = await db.select().from(testimonialsTable).orderBy(asc(testimonialsTable.sortOrder));
  return res.json(rows);
});

router.post("/testimonials", async (req, res) => {
  const parsed = CreateTestimonialBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(testimonialsTable).values({
    authorName: parsed.data.authorName,
    className: parsed.data.className,
    message: parsed.data.message,
    sortOrder: parsed.data.sortOrder ?? 0,
  }).returning();
  return res.status(201).json(inserted[0]);
});

router.put("/testimonials/:id", async (req, res) => {
  const params = UpdateTestimonialParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  const parsed = UpdateTestimonialBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(testimonialsTable).set({
    authorName: parsed.data.authorName,
    className: parsed.data.className,
    message: parsed.data.message,
    sortOrder: parsed.data.sortOrder ?? 0,
  }).where(eq(testimonialsTable.id, params.data.id)).returning();
  if (updated.length === 0) return res.status(404).json({ error: "Not found" });
  return res.json(updated[0]);
});

router.delete("/testimonials/:id", async (req, res) => {
  const params = DeleteTestimonialParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  await db.delete(testimonialsTable).where(eq(testimonialsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
