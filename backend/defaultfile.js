const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const csvParser = require("csv-parser");
const YourTable = require("./models/YourTableModel");

const app = express();

// Multer Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, "upload");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath);
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });


app.post("/api/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: false, message: "No file uploaded." });
    }

    console.log("Uploaded file:", req.file);

    const filePath = req.file.path;
    const rows = [];

    // Read and parse the CSV file
    fs.createReadStream(filePath)
      .pipe(csvParser())
      .on("data", (row) => {
        rows.push(row); 
      })
      .on("end", async () => {
        console.log("CSV file parsed successfully:", rows);

        try {
          await Shipping.bulkCreate(rows, {
            fields: ["column1", "column2", "column3"], 
          });

          console.log("Data inserted into the database successfully.");
          res.status(200).json({
            status: true,
            message: "File uploaded and data inserted successfully!",
          });
        } catch (dbError) {
          console.error("Database error:", dbError);
          res.status(500).json({
            status: false,
            message: "Failed to insert data into the database.",
          });
        } finally {
          // Clean up the uploaded file
          fs.unlinkSync(filePath);
        }
      })
      .on("error", (error) => {
        console.error("Error reading the CSV file:", error);
        res.status(500).json({ status: false, message: "Error processing the file." });
      });
  } catch (error) {
    console.error("Error handling upload:", error);
    res.status(500).json({ status: false, message: "Server error." });
  }
});

// Start the Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
