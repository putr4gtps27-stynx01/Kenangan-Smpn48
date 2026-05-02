import { Router } from "express";
import { db, schoolInfoTable } from "@workspace/db";
import { UpdateSchoolInfoBody } from "@workspace/api-zod";

const router = Router();

router.get("/school-info", async (_req, res) => {
  const rows = await db.select().from(schoolInfoTable).limit(1);
  if (rows.length === 0) {
    const inserted = await db.insert(schoolInfoTable).values({
      name: "SMPN 48 Makassar",
      tagline: "Sampai Jumpa, Kisah Indah",
      description: "SMP Negeri 48 Makassar adalah sekolah menengah pertama negeri yang berlokasi di Kota Makassar, Sulawesi Selatan. Kami berkomitmen untuk menciptakan lingkungan belajar yang inspiratif dan penuh semangat.",
      visi: "Mewujudkan peserta didik yang beriman, berkarakter, berprestasi, dan berwawasan global.",
      misi: "Menyelenggarakan pembelajaran yang berkualitas, membangun karakter yang kuat, dan mengembangkan potensi siswa secara optimal.",
      address: "Makassar, Sulawesi Selatan",
      heroImageUrl: null,
    }).returning();
    return res.json(inserted[0]);
  }
  return res.json(rows[0]);
});

router.put("/school-info", async (req, res) => {
  const parsed = UpdateSchoolInfoBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const existing = await db.select().from(schoolInfoTable).limit(1);
  if (existing.length === 0) {
    const inserted = await db.insert(schoolInfoTable).values(parsed.data).returning();
    return res.json(inserted[0]);
  }
  const updated = await db.update(schoolInfoTable).set(parsed.data).returning();
  return res.json(updated[0]);
});

export default router;
