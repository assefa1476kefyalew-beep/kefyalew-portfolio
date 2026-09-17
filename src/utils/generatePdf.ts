import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, SOFT_SKILLS, CERTIFICATES_LIST, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { DEFAULT_PHOTO_BASE64 } from './defaultPhoto';
import { getDigitalCvUrl, generateCustomQrCode } from './qrCvData';

export type ResumeTemplateType = 'executive' | 'two_column' | 'minimalist';

export interface ResumeCustomizationOptions {
  template?: ResumeTemplateType;
  includeQrCode?: boolean;
  includeProjects?: boolean;
  includeCoursework?: boolean;
  accentColor?: string;
}

/**
 * Gets the permanent high-resolution profile photo for all PDF resumes
 */
function getProfilePhotoBase64(): string {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem('portfolio_permanent_photo');
      if (stored && (stored.startsWith('data:image/jpeg') || stored.startsWith('data:image/png') || stored.startsWith('data:image/webp'))) {
        return stored;
      }
    }
  } catch (e) {
    console.warn('Error retrieving permanent stored photo:', e);
  }
  return DEFAULT_PHOTO_BASE64;
}

/**
 * Synchronously or asynchronously generates a QR Code data URL
 */
async function generateQrCodeUrl(url?: string): Promise<string | null> {
  try {
    const targetUrl = url || getDigitalCvUrl();
    return await QRCode.toDataURL(targetUrl, {
      width: 120,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    });
  } catch (err) {
    console.error('Failed to generate QR code:', err);
    return null;
  }
}

/**
 * Creates the Executive Tech Template PDF (1 Page High-Impact Masterpiece)
 */
export function buildExecutiveTemplate(doc: jsPDF, qrCodeUrl: string | null = null): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 32;
  const contentWidth = pageWidth - margin * 2;

  // Primary Theme Colors
  const navyDark = [15, 23, 42];      // #0f172a
  const navyLight = [30, 41, 59];     // #1e293b
  const primaryBlue = [37, 99, 235];  // #2563eb
  const cyanAccent = [2, 132, 199];   // #0284c7
  const cyanLight = [56, 189, 248];   // #38bdf8
  const bodyText = [51, 65, 85];      // #334155
  const mutedText = [100, 116, 139];  // #64748b
  const borderLine = [226, 232, 240]; // #e2e8f0
  const bgCard = [248, 250, 252];     // #f8fafc

  // Top colored gradient accent bar
  doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.rect(0, 0, pageWidth, 4, 'F');

  // Header Banner Dark Navy
  const headerH = 112;
  doc.setFillColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.rect(0, 4, pageWidth, headerH, 'F');

  // Decorative border below header
  doc.setFillColor(30, 41, 59);
  doc.rect(0, headerH + 2, pageWidth, 2, 'F');

  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(PERSONAL_INFO.name.toUpperCase(), margin, 32);

  // Subtitle / Tagline
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('COMPUTER SCIENCE GRADUATE  •  SOFTWARE DEVELOPER  •  TECH SPECIALIST', margin, 45);

  // Contact Grid inside Header
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);

  // Row 1
  doc.text(`Location: ${PERSONAL_INFO.location}`, margin, 60);
  doc.text(`Phone: ${PERSONAL_INFO.phone}`, margin + 165, 60);

  // Row 2
  doc.text(`DOB: ${PERSONAL_INFO.dob}`, margin, 73);
  doc.text(`Email: ${PERSONAL_INFO.email}`, margin + 165, 73);

  // Row 3 (Links with Clickable Annotations)
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text(`LinkedIn: ${PERSONAL_INFO.linkedin.replace('https://', '')}`, margin, 86);
  doc.link(margin, 78, 190, 10, { url: PERSONAL_INFO.linkedin });

  doc.text(`GitHub: ${PERSONAL_INFO.github.replace('https://', '')}`, margin, 99);
  doc.link(margin, 91, 150, 10, { url: PERSONAL_INFO.github });

  // Photo on top right (kept unaltered with high-end frame)
  const photoSize = 78;
  const photoX = pageWidth - margin - photoSize;
  const photoY = 18;

  try {
    const photoData = getProfilePhotoBase64();
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(photoX - 3, photoY - 3, photoSize + 6, photoSize + 6, 6, 6, 'F');
    doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
    doc.setLineWidth(1.5);
    doc.roundedRect(photoX - 2, photoY - 2, photoSize + 4, photoSize + 4, 5, 5, 'S');

    const format = photoData.startsWith('data:image/png') ? 'PNG' : 'JPEG';
    doc.addImage(photoData, format, photoX, photoY, photoSize, photoSize, undefined, 'FAST');
  } catch (err) {
    console.error('Could not add photo to PDF:', err);
  }

  // Start content sections below header
  let y = 132;

  function drawSectionTitle(title: string, iconSymbol: string = '▪') {
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.roundedRect(margin, y - 9, 14, 12, 2, 2, 'F');
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(iconSymbol, margin + 4, y);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(title.toUpperCase(), margin + 20, y);
    
    doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
    doc.setLineWidth(0.75);
    doc.line(margin + 20 + doc.getTextWidth(title.toUpperCase()) + 8, y - 3, pageWidth - margin, y - 3);
    y += 14;
  }

  // 1. PROFESSIONAL PROFILE
  drawSectionTitle('Professional Profile', '▪');

  const splitBio = doc.splitTextToSize(PERSONAL_INFO.bio, contentWidth - 16);
  const bioBoxH = splitBio.length * 10.5 + 8;

  doc.setFillColor(bgCard[0], bgCard[1], bgCard[2]);
  doc.roundedRect(margin, y, contentWidth, bioBoxH, 4, 4, 'F');
  doc.setDrawColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.setLineWidth(2);
  doc.line(margin, y, margin, y + bioBoxH);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text(splitBio, margin + 8, y + 9);
  y += bioBoxH + 11;

  // 2. EDUCATION
  drawSectionTitle('Education & Academic Distinction', '▪');

  doc.setFillColor(bgCard[0], bgCard[1], bgCard[2]);
  doc.roundedRect(margin, y, contentWidth, 32, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 32, 4, 4, 'S');

  const edu = EDUCATION[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text(edu.institution, margin + 8, y + 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text(edu.location, margin + 105, y + 12);

  // Date pill
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(pageWidth - margin - 88, y + 4, 80, 13, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text(edu.period, pageWidth - margin - 82, y + 13);

  // Degree & GPA
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(navyLight[0], navyLight[1], navyLight[2]);
  doc.text(`${edu.degree} in ${edu.field}`, margin + 8, y + 25);

  // GPA badge
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(margin + 130, y + 17, 135, 11, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(5, 150, 105);
  doc.text(`GPA: ${edu.gpa} (Great Distinction)`, margin + 135, y + 25);

  y += 40;

  // 3. WORK EXPERIENCE
  drawSectionTitle('Work & Practical Experience', '▪');

  EXPERIENCE.forEach((exp, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(exp.company, margin, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    const offset = doc.getTextWidth(exp.company) + 6;
    doc.text(`—  ${exp.role}`, margin + offset, y);

    // Date
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
    doc.text(exp.period, pageWidth - margin - 100, y);
    y += 11;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    exp.description.forEach((d) => {
      const splitDesc = doc.splitTextToSize(`•  ${d}`, contentWidth - 8);
      doc.text(splitDesc, margin + 4, y);
      y += splitDesc.length * 9.5;
    });
    y += idx < EXPERIENCE.length - 1 ? 5 : 8;
  });

  // 4. SKILLS SECTION (2-Column Grid)
  drawSectionTitle('Skills & Technical Capabilities', '▪');

  const colW = (contentWidth - 12) / 2;

  // Left Box: Hard Skills
  doc.setFillColor(bgCard[0], bgCard[1], bgCard[2]);
  doc.roundedRect(margin, y, colW, 110, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.roundedRect(margin, y, colW, 110, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text('TECHNICAL & HARD SKILLS', margin + 8, y + 13);
  doc.setDrawColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.setLineWidth(1);
  doc.line(margin + 8, y + 16, margin + colW - 8, y + 16);

  const techItems = [
    { label: 'Frontend', val: 'HTML5, CSS3, JS, React, Angular, Bootstrap' },
    { label: 'Backend', val: 'PHP, C#, C++, Java, Python, Node.js' },
    { label: 'Networking', val: 'Routing, Switching, Protocols, Cisco Packet Tracer' },
    { label: 'Databases', val: 'MySQL, Oracle, Relational DB Design & Security' },
    { label: 'Systems', val: 'Linux/Windows Admin, Security & Automation' }
  ];

  let itemY = y + 27;
  techItems.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(`• ${item.label}:`, margin + 8, itemY);
    
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const textLeft = margin + 8 + doc.getTextWidth(`• ${item.label}: `);
    const splitVal = doc.splitTextToSize(item.val, colW - (textLeft - margin) - 6);
    doc.text(splitVal, textLeft, itemY);
    itemY += splitVal.length * 8.5 + 5;
  });

  // Right Box: Soft Skills
  const rightX = margin + colW + 12;
  doc.setFillColor(bgCard[0], bgCard[1], bgCard[2]);
  doc.roundedRect(rightX, y, colW, 110, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.roundedRect(rightX, y, colW, 110, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text('SOFT & PROFESSIONAL SKILLS', rightX + 8, y + 13);
  doc.setDrawColor(cyanAccent[0], cyanAccent[1], cyanAccent[2]);
  doc.setLineWidth(1);
  doc.line(rightX + 8, y + 16, rightX + colW - 8, y + 16);

  let softItemY = y + 28;
  SOFT_SKILLS.forEach((skill) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    doc.text('✓  ' + skill, rightX + 8, softItemY);
    softItemY += 13;
  });

  y += 118;

  // 5. CERTIFICATIONS
  drawSectionTitle('Certifications & Verified Credentials', '▪');

  CERTIFICATES_LIST.forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(`•  ${cert.title} (${cert.issuer})`, margin + 4, y);
    
    if (cert.link) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(cyanAccent[0], cyanAccent[1], cyanAccent[2]);
      const linkText = '[Verify Credential]';
      const linkX = pageWidth - margin - doc.getTextWidth(linkText) - 4;
      doc.text(linkText, linkX, y);
      doc.link(linkX, y - 7, doc.getTextWidth(linkText) + 2, 9, { url: cert.link });
    }
    y += 12;
  });

  // Embed Scannable Portfolio QR code in bottom right if available
  if (qrCodeUrl) {
    try {
      const qrSize = 38;
      const qrX = pageWidth - margin - qrSize - 4;
      const qrY = 782;
      doc.addImage(qrCodeUrl, 'PNG', qrX, qrY, qrSize, qrSize, undefined, 'FAST');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(5.5);
      doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
      doc.text('SCAN PORTFOLIO', qrX - 2, qrY + qrSize + 6);
    } catch (e) {
      console.error('Failed to embed QR code in PDF:', e);
    }
  }

  // Subtle Bottom Footer Bar
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.line(margin, 825, pageWidth - margin, 825);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text('Kefyalew Assefa — Curriculum Vitae', margin, 834);
  doc.text('Page 1 of 1', pageWidth / 2 - 12, 834);
  doc.text(`${PERSONAL_INFO.location}  •  ${PERSONAL_INFO.email}`, pageWidth - margin - 200, 834);
}

/**
 * Creates the Modern Two-Column Silicon Valley Sidebar PDF Template
 */
export function buildTwoColumnTemplate(doc: jsPDF, qrCodeUrl: string | null = null): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const sidebarW = 190;
  const mainMargin = 22;
  const mainX = sidebarW + mainMargin;
  const mainW = pageWidth - mainX - 24;

  const navyDark = [15, 23, 42];      // #0f172a
  const primaryBlue = [37, 99, 235];  // #2563eb
  const cyanLight = [56, 189, 248];   // #38bdf8
  const textDark = [30, 41, 59];      // #1e293b
  const textMuted = [100, 116, 139];  // #64748b
  const borderLine = [226, 232, 240]; // #e2e8f0

  // Draw Full Height Sidebar
  doc.setFillColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.rect(0, 0, sidebarW, pageHeight, 'F');

  // Sidebar Accent Stripe
  doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.rect(0, 0, 4, pageHeight, 'F');

  // 1. Sidebar Profile Photo (Centered, unaltered with glow ring)
  const photoSize = 76;
  const photoX = (sidebarW - photoSize) / 2;
  const photoY = 28;

  try {
    const photoData = getProfilePhotoBase64();
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(photoX - 3, photoY - 3, photoSize + 6, photoSize + 6, 6, 6, 'F');
    doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
    doc.setLineWidth(1.5);
    doc.roundedRect(photoX - 2, photoY - 2, photoSize + 4, photoSize + 4, 5, 5, 'S');

    const format = photoData.startsWith('data:image/png') ? 'PNG' : 'JPEG';
    doc.addImage(photoData, format, photoX, photoY, photoSize, photoSize, undefined, 'FAST');
  } catch (e) {
    console.error('Error adding photo to sidebar:', e);
  }

  // Sidebar: Contact Info
  let sideY = 118;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('CONTACT INFO', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.setLineWidth(0.75);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 14;

  const contacts = [
    { label: 'Location', val: PERSONAL_INFO.location },
    { label: 'Phone', val: '+251 989 936 514' },
    { label: 'Alt Phone', val: '+251 955 526 514' },
    { label: 'DOB', val: PERSONAL_INFO.dob },
    { label: 'Email', val: PERSONAL_INFO.email }
  ];

  contacts.forEach((c) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text(c.label.toUpperCase(), 14, sideY);
    sideY += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(241, 245, 249);
    const splitVal = doc.splitTextToSize(c.val, sidebarW - 28);
    doc.text(splitVal, 14, sideY);
    sideY += splitVal.length * 8.5 + 4;
  });

  // Sidebar Links
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('LINKS', 14, sideY);
  sideY += 9;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('LinkedIn Profile ↗', 14, sideY);
  doc.link(14, sideY - 7, 100, 9, { url: PERSONAL_INFO.linkedin });
  sideY += 11;

  doc.text('GitHub Profile ↗', 14, sideY);
  doc.link(14, sideY - 7, 100, 9, { url: PERSONAL_INFO.github });
  sideY += 18;

  // Sidebar: Competency Rating Bars
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('CORE PROFICIENCIES', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 14;

  const proficiencies = [
    { name: 'JavaScript / React', pct: 0.94 },
    { name: 'Routing & Switching', pct: 0.92 },
    { name: 'Node.js & Python', pct: 0.90 },
    { name: 'MySQL & Oracle DB', pct: 0.92 },
    { name: 'Network Security', pct: 0.90 }
  ];

  proficiencies.forEach((p) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(241, 245, 249);
    doc.text(p.name, 14, sideY);

    const barW = sidebarW - 28;
    const barH = 3.5;
    // Track
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(14, sideY + 3, barW, barH, 1, 1, 'F');
    // Filled
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.roundedRect(14, sideY + 3, barW * p.pct, barH, 1, 1, 'F');

    sideY += 15;
  });

  // Sidebar: Languages
  sideY += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('LANGUAGES', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 13;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(241, 245, 249);
  doc.text('• English — Professional Working', 14, sideY);
  sideY += 11;
  doc.text('• Amharic — Native / Bilingual', 14, sideY);
  sideY += 20;

  // Sidebar: QR Code
  if (qrCodeUrl) {
    try {
      const qrSize = 52;
      const qrX = (sidebarW - qrSize) / 2;
      doc.addImage(qrCodeUrl, 'PNG', qrX, sideY, qrSize, qrSize, undefined, 'FAST');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text('SCAN FOR LIVE PORTFOLIO', qrX - 4, sideY + qrSize + 9);
    } catch (e) {
      console.error('Error adding QR to sidebar:', e);
    }
  }

  // ================= MAIN RIGHT COLUMN =================
  let mainY = 32;

  // Name & Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text(PERSONAL_INFO.name.toUpperCase(), mainX, mainY);
  mainY += 14;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text('COMPUTER SCIENCE GRADUATE • SOFTWARE DEVELOPER • TECH SPECIALIST', mainX, mainY);
  mainY += 18;

  function drawMainSection(title: string) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(title.toUpperCase(), mainX, mainY);

    doc.setDrawColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.setLineWidth(1.5);
    doc.line(mainX, mainY + 3, mainX + 28, mainY + 3);

    doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
    doc.setLineWidth(0.5);
    doc.line(mainX + 30, mainY + 3, pageWidth - 24, mainY + 3);
    mainY += 14;
  }

  // 1. Profile Summary
  drawMainSection('Professional Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const splitBio = doc.splitTextToSize(PERSONAL_INFO.bio, mainW);
  doc.text(splitBio, mainX, mainY);
  mainY += splitBio.length * 10 + 10;

  // 2. Education
  drawMainSection('Education & Academic Distinction');
  const edu = EDUCATION[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
  doc.text(edu.institution, mainX, mainY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(`${edu.location}  |  ${edu.period}`, pageWidth - 24 - 130, mainY);
  mainY += 11;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(`${edu.degree} in ${edu.field}`, mainX, mainY);

  // GPA Badge
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(mainX + 170, mainY - 8, 125, 11, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(5, 150, 105);
  doc.text(`GPA: ${edu.gpa} (Great Distinction)`, mainX + 175, mainY);
  mainY += 16;

  // 3. Work Experience
  drawMainSection('Work & Practical Experience');
  EXPERIENCE.forEach((exp, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(exp.company, mainX, mainY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    const off = doc.getTextWidth(exp.company) + 6;
    doc.text(`— ${exp.role}`, mainX + off, mainY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(exp.period, pageWidth - 24 - 90, mainY);
    mainY += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);
    exp.description.forEach((d) => {
      const splitD = doc.splitTextToSize(`• ${d}`, mainW - 4);
      doc.text(splitD, mainX + 2, mainY);
      mainY += splitD.length * 9;
    });
    mainY += idx < EXPERIENCE.length - 1 ? 5 : 8;
  });

  // 4. Key Featured Projects
  drawMainSection('Featured Technical Projects');
  const topProjects = PROJECTS.slice(0, 2);
  topProjects.forEach((proj) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(`• ${proj.title}`, mainX, mainY);
    mainY += 9;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);
    const splitDesc = doc.splitTextToSize(proj.shortDescription, mainW - 4);
    doc.text(splitDesc, mainX + 6, mainY);
    mainY += splitDesc.length * 8.5;

    // Tech tags
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(`Tech: ${proj.tags.join(' • ')}`, mainX + 6, mainY + 2);
    mainY += 11;
  });

  // 5. Certifications
  drawMainSection('Certifications & Verified Credentials');
  CERTIFICATES_LIST.slice(0, 4).forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(navyDark[0], navyDark[1], navyDark[2]);
    doc.text(`• ${cert.title} (${cert.issuer})`, mainX, mainY);

    if (cert.link) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
      const linkTxt = '[Verify]';
      const linkX = pageWidth - 24 - doc.getTextWidth(linkTxt);
      doc.text(linkTxt, linkX, mainY);
      doc.link(linkX, mainY - 6, 25, 8, { url: cert.link });
    }
    mainY += 10.5;
  });
}

/**
 * Creates the Clean Minimalist ATS Template
 */
export function buildMinimalistTemplate(doc: jsPDF): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;

  const dark = [15, 23, 42];
  const blue = [37, 99, 235];
  const muted = [100, 116, 139];
  const body = [51, 65, 85];
  const line = [203, 213, 225];

  // Header Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.text(PERSONAL_INFO.name.toUpperCase(), margin, 38);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(blue[0], blue[1], blue[2]);
  doc.text('COMPUTER SCIENCE GRADUATE • SOFTWARE DEVELOPER • TECH SPECIALIST', margin, 52);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`${PERSONAL_INFO.location}  |  ${PERSONAL_INFO.phone}  |  ${PERSONAL_INFO.email}`, margin, 66);
  doc.text(`LinkedIn: ${PERSONAL_INFO.linkedin}  |  GitHub: ${PERSONAL_INFO.github}`, margin, 78);

  // Divider
  doc.setDrawColor(line[0], line[1], line[2]);
  doc.setLineWidth(1);
  doc.line(margin, 88, pageWidth - margin, 88);

  let y = 106;

  function section(title: string) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(blue[0], blue[1], blue[2]);
    doc.setLineWidth(1.5);
    doc.line(margin, y + 3, margin + 30, y + 3);
    doc.setDrawColor(line[0], line[1], line[2]);
    doc.setLineWidth(0.5);
    doc.line(margin + 32, y + 3, pageWidth - margin, y + 3);
    y += 16;
  }

  // Profile
  section('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(body[0], body[1], body[2]);
  const bio = doc.splitTextToSize(PERSONAL_INFO.bio, contentWidth);
  doc.text(bio, margin, y);
  y += bio.length * 10.5 + 10;

  // Education
  section('Education');
  const edu = EDUCATION[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.text(edu.institution, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`${edu.location} (${edu.period})`, pageWidth - margin - 120, y);
  y += 11;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(blue[0], blue[1], blue[2]);
  doc.text(`${edu.degree} in ${edu.field} — GPA: ${edu.gpa} (Great Distinction)`, margin, y);
  y += 16;

  // Experience
  section('Work Experience');
  EXPERIENCE.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`${exp.company} — ${exp.role}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text(exp.period, pageWidth - margin - 90, y);
    y += 11;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(body[0], body[1], body[2]);
    exp.description.forEach((d) => {
      const splitD = doc.splitTextToSize(`• ${d}`, contentWidth - 8);
      doc.text(splitD, margin + 4, y);
      y += splitD.length * 9.5;
    });
    y += 6;
  });

  // Skills
  section('Technical Skills');
  SKILL_CATEGORIES.forEach((cat) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`• ${cat.name}:`, margin + 4, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(body[0], body[1], body[2]);
    const skillList = cat.skills.map((s) => s.name).join(', ');
    const off = doc.getTextWidth(`• ${cat.name}: `) + margin + 4;
    const splitS = doc.splitTextToSize(skillList, pageWidth - margin - off);
    doc.text(splitS, off, y);
    y += splitS.length * 9 + 4;
  });

  // Certs
  y += 4;
  section('Certifications');
  CERTIFICATES_LIST.forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`• ${cert.title} — ${cert.issuer}`, margin + 4, y);
    if (cert.link) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(blue[0], blue[1], blue[2]);
      const linkTxt = '[Verify]';
      const linkX = pageWidth - margin - doc.getTextWidth(linkTxt);
      doc.text(linkTxt, linkX, y);
      doc.link(linkX, y - 6, 25, 8, { url: cert.link });
    }
    y += 11;
  });
}

/**
 * Creates the requested Resume PDF doc with async QR code support
 */
export async function createResumePdfDocAsync(template: ResumeTemplateType = 'executive'): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const qrCodeUrl = await generateQrCodeUrl();

  if (template === 'two_column') {
    buildTwoColumnTemplate(doc, qrCodeUrl);
  } else if (template === 'minimalist') {
    buildMinimalistTemplate(doc);
  } else {
    buildExecutiveTemplate(doc, qrCodeUrl);
  }

  return doc;
}

/**
 * Synchronous PDF doc builder for immediate legacy use
 */
export function createResumePdfDoc(template: ResumeTemplateType = 'executive'): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  if (template === 'two_column') {
    buildTwoColumnTemplate(doc, null);
  } else if (template === 'minimalist') {
    buildMinimalistTemplate(doc);
  } else {
    buildExecutiveTemplate(doc, null);
  }

  return doc;
}

/**
 * Direct PDF Download
 */
export async function downloadPdfResume(template: ResumeTemplateType = 'executive'): Promise<void> {
  try {
    const doc = await createResumePdfDocAsync(template);
    doc.save(`Kefyalew_Assefa_CV_${template}.pdf`);
  } catch (err) {
    console.error('Async PDF generation error, using fallback:', err);
    try {
      const doc = createResumePdfDoc(template);
      doc.save(`Kefyalew_Assefa_CV_${template}.pdf`);
    } catch {
      window.open('/Kefyalew_Assefa_CV.pdf', '_blank');
    }
  }
}

/**
 * Opens PDF in a new tab for preview/printing
 */
export async function openPdfInNewTab(template: ResumeTemplateType = 'executive'): Promise<void> {
  try {
    const doc = await createResumePdfDocAsync(template);
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  } catch {
    window.open('/Kefyalew_Assefa_CV.pdf', '_blank');
  }
}

/**
 * Generates official JSON Resume format standard (jsonresume.org schema)
 */
export function generateJsonResume(): string {
  const jsonResume = {
    basics: {
      name: PERSONAL_INFO.name,
      label: PERSONAL_INFO.title,
      image: "https://kefyalew-assefa.dev/photo.jpg",
      email: PERSONAL_INFO.email,
      phone: PERSONAL_INFO.phone,
      url: PERSONAL_INFO.github,
      summary: PERSONAL_INFO.bio,
      location: {
        city: "Addis Ababa",
        countryCode: "ET",
        country: "Ethiopia"
      },
      profiles: [
        {
          network: "LinkedIn",
          username: "kefyalew-assefa",
          url: PERSONAL_INFO.linkedin
        },
        {
          network: "GitHub",
          username: "Kefyalew-08",
          url: PERSONAL_INFO.github
        }
      ]
    },
    work: EXPERIENCE.map((exp) => ({
      name: exp.company,
      position: exp.role,
      startDate: exp.period.split('–')[0]?.trim() || '',
      endDate: exp.period.split('–')[1]?.trim() || 'Present',
      summary: exp.description.join(' '),
      highlights: exp.description
    })),
    education: EDUCATION.map((edu) => ({
      institution: edu.institution,
      area: edu.field,
      studyType: edu.degree,
      startDate: "2020-10",
      endDate: "2024-07",
      score: edu.gpa,
      courses: edu.coursework
    })),
    skills: SKILL_CATEGORIES.map((cat) => ({
      name: cat.name,
      keywords: cat.skills.map((s) => s.name)
    })),
    certificates: CERTIFICATES_LIST.map((c) => ({
      name: c.title,
      issuer: c.issuer,
      url: c.link
    })),
    languages: [
      { language: "English", fluency: "Professional Working" },
      { language: "Amharic", fluency: "Native speaker" }
    ]
  };

  return JSON.stringify(jsonResume, null, 2);
}

/**
 * Generates formatted Markdown Resume
 */
export function generateMarkdownResume(): string {
  return `# ${PERSONAL_INFO.name}
**${PERSONAL_INFO.title}**
📍 ${PERSONAL_INFO.location} | 📞 ${PERSONAL_INFO.phone} | ✉️ ${PERSONAL_INFO.email}
🔗 [LinkedIn](${PERSONAL_INFO.linkedin}) | 🔗 [GitHub](${PERSONAL_INFO.github})

---

## 📌 Professional Summary
${PERSONAL_INFO.bio}

---

## 🎓 Education
### **${EDUCATION[0].degree} in ${EDUCATION[0].field}**
**${EDUCATION[0].institution}**, ${EDUCATION[0].location} | *${EDUCATION[0].period}*
- **GPA**: ${EDUCATION[0].gpa} (*Graduated with Great Distinction*)
- **Key Coursework**: ${EDUCATION[0].coursework.join(', ')}

---

## 💼 Work Experience
${EXPERIENCE.map((exp) => `### **${exp.role}** — ${exp.company}
*${exp.period} | ${exp.location}*
${exp.description.map((d) => `- ${d}`).join('\n')}
`).join('\n')}

---

## 🛠️ Technical Competencies
${SKILL_CATEGORIES.map((cat) => `- **${cat.name}**: ${cat.skills.map((s) => s.name).join(', ')}`).join('\n')}

---

## 📜 Verified Certifications
${CERTIFICATES_LIST.map((cert) => `- **${cert.title}** (${cert.issuer})${cert.link ? ` — [Verify Credential](${cert.link})` : ''}`).join('\n')}

---
*Generated from official portfolio of ${PERSONAL_INFO.name}*
`;
}

/**
 * Generates clean ASCII plain text for automated ATS parsers
 */
export function generatePlainTextResume(): string {
  return `======================================================================
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title}
======================================================================
Location: ${PERSONAL_INFO.location}
Phone:    ${PERSONAL_INFO.phone}
Email:    ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub:   ${PERSONAL_INFO.github}

----------------------------------------------------------------------
PROFESSIONAL SUMMARY
----------------------------------------------------------------------
${PERSONAL_INFO.bio}

----------------------------------------------------------------------
EDUCATION
----------------------------------------------------------------------
Institution: ${EDUCATION[0].institution}, ${EDUCATION[0].location}
Degree:      ${EDUCATION[0].degree} in ${EDUCATION[0].field}
Period:      ${EDUCATION[0].period}
GPA:         ${EDUCATION[0].gpa} (Great Distinction)
Coursework:  ${EDUCATION[0].coursework.join(', ')}

----------------------------------------------------------------------
WORK EXPERIENCE
----------------------------------------------------------------------
${EXPERIENCE.map((exp) => `Company:  ${exp.company}
Role:     ${exp.role}
Period:   ${exp.period}
Details:
${exp.description.map((d) => `  * ${d}`).join('\n')}
`).join('\n')}
----------------------------------------------------------------------
TECHNICAL SKILLS
----------------------------------------------------------------------
${SKILL_CATEGORIES.map((cat) => `${cat.name}:\n  ${cat.skills.map((s) => s.name).join(', ')}`).join('\n\n')}

----------------------------------------------------------------------
SOFT SKILLS
----------------------------------------------------------------------
${SOFT_SKILLS.map((s) => `  * ${s}`).join('\n')}

----------------------------------------------------------------------
CERTIFICATIONS
----------------------------------------------------------------------
${CERTIFICATES_LIST.map((c) => `  * ${c.title} (${c.issuer})${c.link ? `\n    URL: ${c.link}` : ''}`).join('\n')}
======================================================================
`;
}
