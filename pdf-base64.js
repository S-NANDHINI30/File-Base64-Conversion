const fs = require("fs");

// Input PDF file
const inputPdf = "C:/Users/NandhiniShanmugasund/Downloads/sampleOT.pdf";
const outputTxt = "C:/Users/NandhiniShanmugasund/Downloads/sampleOT_base64.txt";

// Read PDF as binary
const pdfBuffer = fs.readFileSync(inputPdf);

// Convert to Base64
const base64Data = pdfBuffer.toString("base64");

// Write Base64 to file
fs.writeFileSync(outputTxt, base64Data, "utf8");

console.log("Base64 file created successfully:", outputTxt);
