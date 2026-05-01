import { Router } from "express";
import { db, studentsTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import { CreateStudentBody, UpdateStudentBody, UpdateStudentParams, DeleteStudentParams } from "@workspace/api-zod";

const router = Router();

router.get("/students", async (req, res) => {
  const rows = await db.select().from(studentsTable).orderBy(asc(studentsTable.sortOrder));
  return res.json(rows);
});

router.post("/students", async (req, res) => {
  const parsed = CreateStudentBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const inserted = await db.insert(studentsTable).values({
    name: parsed.data.name,
    className: parsed.data.className,
    color: parsed.data.color,
    sortOrder: parsed.data.sortOrder ?? 0,
  }).returning();
  return res.status(201).json(inserted[0]);
});

router.put("/students/:id", async (req, res) => {
  const params = UpdateStudentParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  const parsed = UpdateStudentBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const updated = await db.update(studentsTable).set({
    name: parsed.data.name,
    className: parsed.data.className,
    color: parsed.data.color,
    sortOrder: parsed.data.sortOrder ?? 0,
  }).where(eq(studentsTable.id, params.data.id)).returning();
  if (updated.length === 0) return res.status(404).json({ error: "Not found" });
  return res.json(updated[0]);
});

router.delete("/students/:id", async (req, res) => {
  const params = DeleteStudentParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) return res.status(400).json({ error: "Invalid id" });
  await db.delete(studentsTable).where(eq(studentsTable.id, params.data.id));
  return res.status(204).send();
});

export default router;
