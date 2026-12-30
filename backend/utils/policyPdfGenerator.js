import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generatePolicyPDF = async (policy, user, vehicle, quote) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
      bufferPages: true,
      pdfVersion: "1.7",
      lang: "en-US",
      tagged: true,
      displayTitle: true,
      info: {
        Title: `Policy Document - ${policy.id}`,
        Author: "Abay Insurance S.C.",
        Subject: "Insurance Policy",
        Keywords: "insurance,policy,contract",
        CreationDate: new Date(),
        ModDate: new Date(),
      },
    });

    const buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      // Verify PDF header
      if (!pdfData.slice(0, 5).equals(Buffer.from("%PDF-"))) {
        console.warn("Generated PDF has invalid header");
      }
      resolve(pdfData);
    });
    doc.on("error", reject);

    // Build the document
    generateHeader(doc);
    generatePolicyInfo(doc, policy, user, vehicle);
    generateCoverageDetails(doc, policy);
    generateTerms(doc, policy);
    generateFooter(doc);

    doc.flushPages();
    doc.end();
  });
};

const generateHeader = (doc) => {
  doc
    .fillColor("#1e293b")
    .font("Helvetica-Bold")
    .fontSize(20)
    .text("ABAY INSURANCE S.C.", 50, 45, { align: "center" })
    .font("Helvetica")
    .fillColor("#64748b")
    .fontSize(9.5)
    .text("123 Insurance Street, Addis Ababa, Ethiopia", 50, 70, { align: "center" });

  doc
    .moveTo(50, 90)
    .lineTo(545, 90)
    .strokeColor("#cbd5e1")
    .lineWidth(1)
    .stroke();
};

const generatePolicyInfo = (doc, policy, user, vehicle) => {
  doc
    .fillColor("#0f172a")
    .font("Helvetica-Bold")
    .fontSize(13)
    .text("Policy Information", 50, 108);

  const holderName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email || "Valued Policyholder"
    : "Valued Policyholder";

  const issueDateStr = policy.startDate
    ? new Date(policy.startDate).toLocaleDateString()
    : new Date().toLocaleDateString();

  const expireDateStr = policy.endDate
    ? new Date(policy.endDate).toLocaleDateString()
    : "Active Policy Period";

  doc
    .font("Helvetica")
    .fillColor("#334155")
    .fontSize(10)
    .text(`Policy Holder: ${holderName}`, 50, 128)
    .text(`Policy Number: ${policy.id}`)
    .text(`Issue Date: ${issueDateStr}`)
    .text(`Expiration Date: ${expireDateStr}`);

  // Two-column layout for Vehicle Information & Premium Details to keep everything clean on 1 page
  doc
    .fillColor("#0f172a")
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Vehicle Information", 50, 200);
  doc
    .font("Helvetica")
    .fillColor("#334155")
    .fontSize(10)
    .text(`Make: ${vehicle?.brand || "Registered Vehicle"}`, 50, 219)
    .text(`Model: ${vehicle?.model || "Standard"}`)
    .text(`Year: ${vehicle?.year || "N/A"}`)
    .text(`VIN: ${vehicle?.vin || "N/A"}`);

  doc
    .fillColor("#0f172a")
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Premium Details", 310, 200);
  doc
    .font("Helvetica")
    .fillColor("#334155")
    .fontSize(10)
    .text(`Base Premium: ${Number(policy.basePrice || 0).toFixed(2)} ETB`, 310, 219)
    .text(`Total Premium: ${Number(policy.premiumAmount || 0).toFixed(2)} ETB`)
    .text(`Billing Cycle: Monthly`);

  doc.x = 50;
  doc.y = 290;
};

const generateCoverageDetails = (doc, policy) => {
  doc
    .moveTo(50, doc.y)
    .lineTo(545, doc.y)
    .strokeColor("#e2e8f0")
    .lineWidth(0.75)
    .stroke();

  doc
    .fillColor("#0f172a")
    .font("Helvetica-Bold")
    .fontSize(13)
    .text("Coverage Details", 50, doc.y + 14);

  let coverageDetails;
  try {
    coverageDetails =
      typeof policy.coverageDetails === "string"
        ? JSON.parse(policy.coverageDetails)
        : policy.coverageDetails || {};
  } catch {
    coverageDetails = { Standard: "Auto insurance coverage" };
  }

  doc.font("Helvetica").fillColor("#334155").fontSize(10).moveDown(0.35);
  for (const [key, value] of Object.entries(coverageDetails)) {
    doc.text(`${key}: ${String(value)}`, 50);
  }

  if (policy.coverageAmount) {
    doc.text(`Coverage Limit: ${Number(policy.coverageAmount).toFixed(2)} ETB`, 50);
  }

  doc.moveDown(1);
};

const generateTerms = (doc, policy) => {
  doc
    .moveTo(50, doc.y)
    .lineTo(545, doc.y)
    .strokeColor("#e2e8f0")
    .lineWidth(0.75)
    .stroke();

  doc
    .fillColor("#0f172a")
    .font("Helvetica-Bold")
    .fontSize(13)
    .text("Terms and Conditions", 50, doc.y + 14);

  const terms =
    policy.termsAndConditions ||
    `1. This policy is valid for the term specified above.
2. Premium payments must be made on time to maintain coverage.
3. Claims must be reported within 30 days of incident.
4. Deductibles apply per claim as specified in your policy documents.
5. Coverage is subject to the terms and limits outlined in this document.`;

  doc
    .font("Helvetica")
    .fillColor("#334155")
    .fontSize(9.5)
    .moveDown(0.35)
    .text(terms, 50, doc.y, { align: "left", width: 495, lineGap: 3 });
};

const generateFooter = (doc) => {
  doc
    .moveTo(50, 742)
    .lineTo(545, 742)
    .strokeColor("#e2e8f0")
    .lineWidth(0.75)
    .stroke();

  doc
    .fillColor("#64748b")
    .font("Helvetica")
    .fontSize(8)
    .text(
      "Thank you for choosing our insurance services. For any questions, please contact our customer service at +251 123 456 789 or email support@insurance.com",
      50,
      752,
      { align: "center", width: 495, lineBreak: false }
    );
};

export const savePolicyPDF = async (policy, user, vehicle, quote) => {
  try {
    const pdfBuffer = await generatePolicyPDF(policy, user, vehicle, quote);

    // Use process.cwd() for better reliability
    const docsDir = path.join(process.cwd(), "public", "policy-documents");

    if (!fs.existsSync(docsDir)) {
      fs.mkdirSync(docsDir, { recursive: true });
    }

    const pdfPath = path.join(docsDir, `policy_${policy.id}.pdf`);
    fs.writeFileSync(pdfPath, pdfBuffer);

    // Verify the file was written
    if (!fs.existsSync(pdfPath)) {
      throw new Error("Failed to save PDF file");
    }

    return `/policy-documents/policy_${policy.id}.pdf`;
  } catch (error) {
    console.error("Error saving PDF:", error);
    throw error;
  }
};
