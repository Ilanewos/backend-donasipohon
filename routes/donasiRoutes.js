const express = require("express");
const router = express.Router();
const donasiController = require("../controllers/donasiController");

router.get("/", donasiController.getDonasi);
router.post("/", donasiController.addDonasi);
router.put("/:id", donasiController.updateDonasi);
router.delete("/:id", donasiController.deleteDonasi);

module.exports = router;
