import Ai_Report_Model from "../models/garden.model.js";
import generatePlantReport from "../services/ai.service.js";


const generatePlantReportController = async (req, res) => {
    try {
        const { userLocation } = req.body;

        if (!userLocation) {
            return res.status(400).json({ message: "User location is required" });
        }

        const plantRecommendations = await generatePlantReport({
            userLocation,
        });

        // Map recommendations to include user ID if present and prepare for database insertion
        const reportsToCreate = plantRecommendations.map(report => ({
            ...report,
            user: req.user ? req.user.Id : null,
            plantLocation: report.plantLocation // This matches model field name
        }));

        const plantReports = await Ai_Report_Model.insertMany(reportsToCreate);

        res.status(201).json({
            message: "Plant Recommendations Generated Successfully",
            plantReports
        })

    }
    catch (error) {
        console.error("Garden Report Error:", error);
        res.status(500).json({
            message: "Failed to generate garden report",
            error: error.message,
        });
    }
};

export default generatePlantReportController;