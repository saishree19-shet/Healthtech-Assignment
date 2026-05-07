const express = require("express");

const {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update,
    remove
} = require("../controllers/prescriptionController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
    "/create",
    authMiddleware,
    roleMiddleware("doctor"),
    create
);

router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("doctor"),
    doctorPrescriptions
);

router.get(
    "/patient",
    authMiddleware,
    roleMiddleware("patient"),
    patientPrescriptions
);

router.put(
    "/update/:id",
    authMiddleware,
    roleMiddleware("doctor"),
    update
);
router.delete(
    "/delete/:id",
    authMiddleware,
    roleMiddleware("doctor"),
    remove
);
module.exports = router;