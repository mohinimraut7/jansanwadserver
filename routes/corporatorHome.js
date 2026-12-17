const express = require("express");
const auth = require("../middlewares/auth");
const corporatorOnly = require("../middlewares/corporatorOnly");
const { getMeetings, getAgendaSizes } = require("../controllers/corporatorHome");

const router = express.Router();

router.get("/meetings", auth, corporatorOnly, getMeetings);
router.get("/meetings/:id/agendaSizes", auth, corporatorOnly, getAgendaSizes);

module.exports = router;
