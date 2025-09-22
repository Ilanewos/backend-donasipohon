const db = require("../db");

// Get all donations
exports.getDonasi = (req, res) => {
  db.query("SELECT * FROM tb_donasi", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Add donation
exports.addDonasi = (req, res) => {
  const { namaUser, namaPohon, lokasi } = req.body;
  db.query(
    "INSERT INTO tb_donasi (namaUser, namaPohon, lokasi) VALUES (?, ?, ?)",
    [namaUser, namaPohon, lokasi],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Donasi berhasil ditambahkan", id: result.insertId });
    }
  );
};

// Update donation
exports.updateDonasi = (req, res) => {
  const { id } = req.params;
  const { namaUser, namaPohon, lokasi } = req.body;
  db.query(
    "UPDATE tb_donasi SET namaUser = ?, namaPohon = ?, lokasi = ? WHERE id = ?",
    [namaUser, namaPohon, lokasi, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Donasi berhasil diupdate" });
    }
  );
};

// Delete donation
exports.deleteDonasi = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM tb_donasi WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Donasi berhasil dihapus" });
  });
};
