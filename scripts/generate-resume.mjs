// =============================================================
//  Standalone PDF resume generator
//  Reads your details from src/data/content.js and produces
//  public/resume.pdf — the same file the website's "Download PDF"
//  button links to.
//
//  Run with:  npm run resume
// =============================================================

import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import * as content from "../src/data/content.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, "../public/resume.pdf");

const { profile, about, skills, projects, contact, socials } = content;
// Optional sections — add `export const experience = [...]` / `education = [...]`
// to content.js and they'll automatically appear in the resume.
const experience = content.experience || [];
const education = content.education || [];

// ---- Theme ----
const COLORS = {
  ink: "#111827",
  dim: "#4b5563",
  accent: "#4f46e5",
  rule: "#d1d5db",
};
const PAGE_MARGIN = 50;

mkdirSync(dirname(OUT_PATH), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: {
    top: PAGE_MARGIN,
    bottom: PAGE_MARGIN,
    left: PAGE_MARGIN,
    right: PAGE_MARGIN,
  },
  info: {
    Title: `${profile.name} — Resume`,
    Author: profile.name,
  },
});

doc.pipe(createWriteStream(OUT_PATH));

const pageWidth = doc.page.width - PAGE_MARGIN * 2;

function contentWidthText(text, options = {}) {
  doc.text(text, { width: pageWidth, ...options });
}

function rule(gap = 8) {
  doc.moveDown(0.3);
  const y = doc.y;
  doc
    .strokeColor(COLORS.rule)
    .lineWidth(1)
    .moveTo(PAGE_MARGIN, y)
    .lineTo(PAGE_MARGIN + pageWidth, y)
    .stroke();
  doc.moveDown(gap / 14);
}

function sectionTitle(label) {
  doc.moveDown(0.6);
  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor(COLORS.accent)
    .text(label.toUpperCase(), { characterSpacing: 1 });
  rule();
}

// ---------- Header ----------
doc
  .font("Helvetica-Bold")
  .fontSize(26)
  .fillColor(COLORS.ink)
  .text(profile.name);

doc
  .font("Helvetica")
  .fontSize(13)
  .fillColor(COLORS.accent)
  .text(profile.roles?.[0] || "Developer");

const contactBits = [
  profile.location,
  contact?.email || socials?.email,
  profile.phone,
  socials?.github,
  socials?.linkedin,
].filter(Boolean);

doc.moveDown(0.3);
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.dim)
  .text(contactBits.join("   |   "), { width: pageWidth });

rule(10);

// ---------- Summary ----------
if (about?.paragraphs?.length) {
  sectionTitle("Summary");
  doc.font("Helvetica").fontSize(10.5).fillColor(COLORS.dim);
  about.paragraphs.forEach((p) => {
    contentWidthText(p, { lineGap: 2 });
    doc.moveDown(0.4);
  });
}

// ---------- Skills ----------
if (skills?.length) {
  sectionTitle("Skills");
  skills.forEach((group) => {
    doc.font("Helvetica-Bold").fontSize(10).fillColor(COLORS.ink);
    doc.text(`${group.category}:  `, { continued: true });
    doc
      .font("Helvetica")
      .fillColor(COLORS.dim)
      .text(group.items.join(", "));
    doc.moveDown(0.2);
  });
}

// ---------- Experience (optional) ----------
if (experience.length) {
  sectionTitle("Experience");
  experience.forEach((job) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.ink);
    doc.text(`${job.title}`, { continued: true });
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.dim)
      .text(job.dates ? `   ${job.dates}` : "");
    doc.font("Helvetica-Oblique").fontSize(10).fillColor(COLORS.accent);
    doc.text(job.company || "");
    if (job.bullets?.length) {
      doc.font("Helvetica").fontSize(10).fillColor(COLORS.dim);
      job.bullets.forEach((b) =>
        doc.text(`•  ${b}`, { width: pageWidth, indent: 6, lineGap: 1 })
      );
    }
    doc.moveDown(0.5);
  });
}

// ---------- Projects ----------
if (projects?.length) {
  sectionTitle("Projects");
  projects.forEach((project) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.ink);
    doc.text(project.title);
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.dim)
      .text(project.description, { width: pageWidth, lineGap: 1 });
    const meta = [
      project.tags?.length ? `Tech: ${project.tags.join(", ")}` : null,
      project.link,
      project.repo,
    ].filter(Boolean);
    if (meta.length) {
      doc.fontSize(9).fillColor(COLORS.accent).text(meta.join("   ·   "));
    }
    doc.moveDown(0.5);
  });
}

// ---------- Education (optional) ----------
if (education.length) {
  sectionTitle("Education");
  education.forEach((edu) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.ink);
    doc.text(edu.degree, { continued: true });
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.dim)
      .text(edu.dates ? `   ${edu.dates}` : "");
    doc.font("Helvetica").fontSize(10).fillColor(COLORS.dim).text(edu.school || "");
    doc.moveDown(0.4);
  });
}

doc.end();

console.log(`✓ Resume generated at ${OUT_PATH}`);
