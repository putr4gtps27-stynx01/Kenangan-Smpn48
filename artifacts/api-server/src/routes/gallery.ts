import { Router } from "express";
import { db, galleryItemsTable } from "@workspace/db";
import { CreateGalleryItemBody, UpdateGalleryItemBody, UpdateGalleryItemParams, DeleteGalleryItemParams } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/gallery", async (_req, res) => {
  const rows = await db.select().from(galleryItemsTable).orderBy(galleryItemsTable.sortOrder);
  return res.json(rows);
});

router.post("/gallery", async (req, res) => {
  const parsed = CreateGalleryItemBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(galleryItemsTable).values(parsed.data).returning();
  return res.status(201).json(inserted[0]);
});

router.put("/gallery/:id", async (req, res) => {
  const params = UpdateGalleryItemParams.safeParse({ id: Number(req.params.id) });
  const body = UpdateGalleryItemBody.safeParse(req.body);
  if (!params.success || !body.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(galleryItemsTable).set(body.data).where(eq(galleryItemsTable.id, params.data.id)).returning();
  if (!updated.length) return res.status(404).json({ error: "Not found" });
  return res.json(updated[0]);
});

router.delete("/gallery/:id", async (req, res) => {
  const params = DeleteGalleryItemParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid input" });
  await db.delete(galleryItemsTable).where(eq(galleryItemsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
