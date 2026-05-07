const {
    createPrescription,
    getDoctorPrescriptions,
    getPatientPrescriptions,
    updatePrescription,
       deletePrescription
} = require("../models/prescriptionModel");

const create = (req, res) => {

    const { patient_id, medicine, dosage, notes } = req.body;

    createPrescription(
        req.user.id,
        patient_id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Prescription created"
            });
        }
    );
};

const doctorPrescriptions = (req, res) => {

    getDoctorPrescriptions(req.user.id, (err, rows) => {
        res.json(rows);
    });
};

const patientPrescriptions = (req, res) => {

    getPatientPrescriptions(req.user.id, (err, rows) => {
        res.json(rows);
    });
};

const update = (req, res) => {

    const { id } = req.params;

    const { medicine, dosage, notes } = req.body;

    updatePrescription(
        id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Prescription updated successfully"
            });
        }
    );
};
const remove = (req, res) => {

    const { id } = req.params;

    deletePrescription(id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Prescription deleted successfully"
        });
    });
};
module.exports = {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update,
    remove
};