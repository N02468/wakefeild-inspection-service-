import  express from "express";
import Report from "../model/Report.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      ciNo,
      invoiceNo,
      seller,
      buyer,
      consignment,
      dateOfAttendance,
      placeOfSdt,
      weighbridgeName,
      vehicles
    } = req.body;

    const totalNetWeight = vehicles.reduce(
      (total, vehicle) =>
        total + (Number(vehicle.netWeight) || 0),
      0
    );

    const report = new Report({
      ciNo,
      invoiceNo,
      seller,
      buyer,
      consignment,
      dateOfAttendance,
      placeOfSdt,
      weighbridgeName,
      vehicles,
      totalNetWeight
    });

    const savedReport = await report.save();

    res.status(201).json({
      success: true,
      message: "Report saved successfully",
      report: savedReport
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to save report",
      error: error.message
    });
  }
});

export default router;