const fs = require("fs");

// Input base64 file
const inputFile = "C:/Users/NandhiniShanmugasund/Downloads/tmp.txt.bak";
const outputPdf = "C:/Users/NandhiniShanmugasund/Downloads/sampleOT.pdf"; // Output PDF file path

// Read base64 content
let base64Data = fs.readFileSync(inputFile, "utf8");

// Remove possible metadata if present
if (base64Data.includes(",")) {
    base64Data = base64Data.split(",")[1];
}

// Decode base64 to buffer
const pdfBuffer = Buffer.from(base64Data, "base64");

// Write PDF file
fs.writeFileSync(outputPdf, pdfBuffer);

console.log("PDF created successfully:", outputPdf);
