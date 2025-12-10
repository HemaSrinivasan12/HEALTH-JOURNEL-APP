const express = require('express');
const router = express.Router();
const MedicalDetails = require('../models/medicalDetails');

// Get medical details by userId
router.get('/:userId', async (req, res) => {
  try {
    const details = await MedicalDetails.findOne({ userId: req.params.userId });
    res.json(details || {});
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Save or update medical details by userId
router.post('/:userId', async (req, res) => {
  try {
    let { allergies, medications, chronic, surgeries, immunizations, family } = req.body;
    // Ensure these fields are arrays for backward compatibility
    if (!Array.isArray(medications)) medications = medications ? [medications] : [];
    if (!Array.isArray(surgeries)) surgeries = surgeries ? [surgeries] : [];
    if (!Array.isArray(immunizations)) immunizations = immunizations ? [immunizations] : [];
    let details = await MedicalDetails.findOne({ userId: req.params.userId });
    if (details) {
      details.allergies = allergies;
      details.medications = medications;
      details.chronic = chronic;
      details.surgeries = surgeries;
      details.immunizations = immunizations;
      details.family = family;
      await details.save();
    } else {
      details = new MedicalDetails({
        userId: req.params.userId,
        allergies,
        medications,
        chronic,
        surgeries,
        immunizations,
        family
      });
      await details.save();
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Export medical details as JSON report
// router.get('/:userId/export', async (req, res) => {
//   try {
//     const details = await MedicalDetails.findOne({ userId: req.params.userId });
//     if (!details) {
//       return res.status(404).json({ error: 'No medical details found' });
//     }
//     res.setHeader('Content-Disposition', 'attachment; filename=medical-details-report.json');
//     res.setHeader('Content-Type', 'application/json');
//     res.send(JSON.stringify(details, null, 2));
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// });

module.exports = router; 