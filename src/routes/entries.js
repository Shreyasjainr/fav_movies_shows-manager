const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");
const { entrySchema } = require("../validators/entryValidator");

router.post("/", async (req, res) => {
  const { error, value } = entrySchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const entry = await prisma.entry.create({ data: value });
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (req, res) => {
  const page = Math.max(parseInt(req.query.page || "1", 10), 1);
  const limit = Math.max(parseInt(req.query.limit || "10", 10), 1);
  const search = req.query.search || "";

  const where = search
    ? { title: { contains: search, mode: "insensitive" } }
    : {};

  try {
    const [total, items] = await Promise.all([
      prisma.entry.count({ where }),
      prisma.entry.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" }
      })
    ]);

    res.json({ page, limit, total, items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.put("/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const { error, value } = entrySchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const updated = await prisma.entry.update({ where: { id }, data: value });
    res.json(updated);
  } catch (err) {
    console.error(err);
    if (err.code === "P2025") return res.status(404).json({ error: "Entry not found" });
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  try {
    await prisma.entry.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    if (err.code === "P2025") return res.status(404).json({ error: "Entry not found" });
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
