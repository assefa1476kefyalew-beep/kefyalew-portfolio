import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { 
  PERSONAL_INFO, 
  EDUCATION, 
  EXPERIENCE, 
  SOFT_SKILLS, 
  CERTIFICATES_LIST, 
  PROJECTS, 
  SKILL_CATEGORIES 
} from '../data/portfolioData';
import { DEFAULT_PHOTO_BASE64 } from './defaultPhoto';
import { getDigitalCvUrl } from './qrCvData';

export type ResumeTemplateType = 'orb' | 'executive' | 'two_column' | 'minimalist';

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
      width: 140,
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
 * Asynchronously generates a circular-clipped PNG data URL from a base64 profile image
 * This guarantees the avatar orb has no square corners or raster distortion in the PDF
 */
async function generateCircularAvatarUrl(imgDataUrl?: string): Promise<string> {
  const source = imgDataUrl || getProfilePhotoBase64();
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return source;
  }
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const size = 320;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(source);

          ctx.clearRect(0, 0, size, size);
          ctx.save();
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2, true);
          ctx.closePath();
          ctx.clip();

          // Square center-crop fill
          const minDim = Math.min(img.width, img.height);
          const sx = (img.width - minDim) / 2;
          const sy = (img.height - minDim) / 2;
          ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
          ctx.restore();

          resolve(canvas.toDataURL('image/png'));
        } catch (e) {
          console.warn('Canvas circular clip error:', e);
          resolve(source);
        }
      };
      img.onerror = () => resolve(source);
      img.src = source;
    } catch {
      resolve(source);
    }
  });
}

/**
 * Helper to draw a modern section title bar with accent indicator
 */
function drawModernSectionHeader(
  doc: jsPDF, 
  title: string, 
  x: number, 
  y: number, 
  width: number, 
  accentColor: number[] = [79, 70, 229],
  textColor: number[] = [15, 23, 42]
): number {
  // Pill accent
  doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.roundedRect(x, y - 9, 4, 13, 1.5, 1.5, 'F');

  // Title text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.text(title.toUpperCase(), x + 10, y + 1);

  // Modern horizontal line
  const textW = doc.getTextWidth(title.toUpperCase());
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.75);
  doc.line(x + 14 + textW, y - 2, x + width, y - 2);

  return y + 14;
}

/**
 * Helper to draw standard page footer
 */
function drawPageFooter(doc: jsPDF, pageNum: number, totalPages: number): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const footerY = 826;
  const margin = 32;

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(margin, footerY - 8, pageWidth - margin, footerY - 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text(`Kefyalew Assefa — Curriculum Vitae`, margin, footerY);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth / 2 - 14, footerY);
  doc.text(`${PERSONAL_INFO.email}  •  ${PERSONAL_INFO.phone.split('/')[0].trim()}`, pageWidth - margin - 180, footerY);
}

/**
 * =========================================================================
 * CRAFT-CV "ORB" TEMPLATE (Universal, Clean, 2-Page Architectural Tech CV)
 * Modeled after https://craft-cv.com/generator/?cvid=3291496&l=en#orb
 * Signature Features:
 * - Two-column format with full-height soft-slate sidebar
 * - Circular avatar "Orb" with vibrant cyan ring & halo
 * - 5-dot circular skill rating meters (●●●●●)
 * - Timeline work experience with circular orb nodes
 * - Clean section headers with circular orb badges
 * - Official recruitment declaration / GDPR consent statement
 * =========================================================================
 */
export function buildCraftCvOrbTemplate(
  doc: jsPDF, 
  qrCodeUrl: string | null = null,
  circularAvatarUrl: string | null = null
): void {
  const pageWidth = doc.internal.pageSize.getWidth();   // 595.28 pt
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89 pt
  const margin = 28;
  const contentWidth = pageWidth - margin * 2; // 539.28 pt

  // Authentic Craft-CV "Orb" Palette
  const tealAccent = [0, 142, 142];  // #008e8e - Authentic Craft-CV Orb Teal
  const darkSlate = [15, 23, 42];     // #0f172a - Deep Slate
  const charcoal = [30, 41, 59];     // #1e293b
  const bodyText = [51, 65, 85];      // #334155 - High readability slate
  const mutedGray = [100, 116, 139];  // #64748b - Slate Gray
  const lightBg = [248, 250, 252];    // #f8fafc - Soft Card Tint
  const borderLine = [226, 232, 240]; // #e2e8f0 - Crisp subtle divider line
  const activeGreen = [16, 185, 129]; // #10b981 - Status badge

  // Helper for Section Header (Crisp Teal Title with iconic circular Orb badge and thin divider)
  const drawSectionHeader = (
    title: string, 
    y: number, 
    customWidth: number = contentWidth, 
    startX: number = margin
  ): number => {
    // Orb bullet indicator at start
    doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.circle(startX + 3.5, y - 3, 3, 'F');

    // Section title text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.text(title.toUpperCase(), startX + 11, y);

    // Separator line
    const textW = doc.getTextWidth(title.toUpperCase());
    doc.setDrawColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.setLineWidth(0.75);
    doc.line(startX + 15 + textW, y - 3, startX + customWidth, y - 3);

    return y + 13;
  };

  // Helper to draw Craft-CV watermark and footer
  const drawCraftWatermark = (pNum: number, totalPages: number = 2) => {
    const wX = pageWidth - margin - 35;
    const wY = pageHeight - 16;

    // Small CRAFT-CV box
    doc.setDrawColor(140, 140, 140);
    doc.setLineWidth(0.5);
    doc.rect(wX + 7, wY - 7, 20, 7.5, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5);
    doc.setTextColor(60, 60, 60);
    doc.text('CRAFT', wX + 10, wY - 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4);
    doc.setTextColor(110, 110, 110);
    doc.text('WWW.CRAFT-CV.COM', wX + 4.5, wY + 3.5);

    // Bottom footer details
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
    doc.text(`Kefyalew Assefa  •  ${PERSONAL_INFO.email}  •  +251989936514`, margin, wY);
    doc.text(`Page ${pNum} of ${totalPages}`, pageWidth / 2 - 12, wY);
  };

  // =========================================================================
  // PAGE 1: KEFYALEW ASSEFA CV (Craft-CV Orb Flagship)
  // =========================================================================

  // Top accent subtle line
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.rect(margin, 18, contentWidth, 2, 'F');

  // 1. Candidate Full Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('KEFYALEW ASSEFA', margin, 38);

  // Subtitle / Professional Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.text('FULL-STACK SOFTWARE DEVELOPER & COMPUTER SCIENTIST', margin, 49);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
  doc.text('B.Sc. in Computer Science (Great Distinction, CGPA: 3.78)  •  Software Engineering, Networks & Applied AI', margin, 58);

  // Circular Avatar "Orb" on top right
  const photoCenterX = 506;
  const photoCenterY = 56;
  const photoRadius = 36;

  // Outer thick teal ring border
  doc.setDrawColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.setLineWidth(3.5);
  doc.circle(photoCenterX, photoCenterY, photoRadius, 'S');

  // Photo
  try {
    const photoData = circularAvatarUrl || getProfilePhotoBase64();
    const format = photoData.startsWith('data:image/png') ? 'PNG' : 'JPEG';
    const imgSize = (photoRadius - 2) * 2;
    doc.addImage(
      photoData,
      format,
      photoCenterX - photoRadius + 2,
      photoCenterY - photoRadius + 2,
      imgSize,
      imgSize,
      undefined,
      'FAST'
    );
  } catch (err) {
    console.error('Error drawing photo orb:', err);
  }

  // Active status orb bead at bottom-right of photo
  doc.setFillColor(activeGreen[0], activeGreen[1], activeGreen[2]);
  doc.circle(photoCenterX + 25, photoCenterY + 25, 4.2, 'F');
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(1.2);
  doc.circle(photoCenterX + 25, photoCenterY + 25, 4.2, 'S');

  // Contact Details Grid (2 rows under the headline, before the photo)
  // Row 1: Location, Phone, Email
  const cY1 = 70;
  // Badge: Location
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(margin + 5, cY1 - 2, 4.5, 'F');
  doc.setFillColor(255, 255, 255);
  doc.circle(margin + 5, cY1 - 2, 1.8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('Location:', margin + 12, cY1);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('Addis Ababa, Ethiopia', margin + 46, cY1);

  // Badge: Phone
  const pX = margin + 140;
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(pX + 5, cY1 - 2, 4.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5);
  doc.setTextColor(255, 255, 255);
  doc.text('TEL', pX + 2.5, cY1);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('Phone:', pX + 12, cY1);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('+251989936514  /  +251955526514', pX + 41, cY1);
  doc.link(pX + 41, cY1 - 6, 120, 8, { url: 'tel:+251989936514' });

  // Row 2: Email, Birthdate
  const cY2 = 82;
  // Badge: Email
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(margin + 5, cY2 - 2, 4.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(255, 255, 255);
  doc.text('@', margin + 3.2, cY2);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('Email:', margin + 12, cY2);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  const emailTxt = 'assefa1476kefyalew@gmail.com';
  doc.text(emailTxt, margin + 38, cY2);
  doc.link(margin + 38, cY2 - 6, doc.getTextWidth(emailTxt), 8, { url: `mailto:${emailTxt}` });

  // Badge: Birthdate
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(pX + 5, cY2 - 2, 4.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5);
  doc.setTextColor(255, 255, 255);
  doc.text('DOB', pX + 2.2, cY2);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('Birth Date:', pX + 12, cY2);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('23/05/1999 (Age 27)', pX + 52, cY2);

  // Social Links Bar (LinkedIn, GitHub, Live Demo)
  let y = 98;
  y = drawSectionHeader('SOCIAL & PORTFOLIO LINKS', y);

  // LinkedIn
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(margin + 5, y - 2, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(255, 255, 255);
  doc.text('in', margin + 3.2, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('LinkedIn: ', margin + 13, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  const lnkTxt = 'linkedin.com/in/kefyalew-assefa-527784289/';
  doc.text(lnkTxt, margin + 49, y);
  doc.link(margin + 49, y - 6, doc.getTextWidth(lnkTxt), 8, { url: PERSONAL_INFO.linkedin });

  // GitHub
  const ghX = 250;
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(ghX + 5, y - 2, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5);
  doc.setTextColor(255, 255, 255);
  doc.text('GIT', ghX + 2.2, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('GitHub: ', ghX + 13, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  const ghTxt = 'github.com/Kefyalew-08';
  doc.text(ghTxt, ghX + 45, y);
  doc.link(ghX + 45, y - 6, doc.getTextWidth(ghTxt), 8, { url: PERSONAL_INFO.github });

  // Live Demo
  const dmX = 405;
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(dmX + 5, y - 2, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(255, 255, 255);
  doc.text('WEB', dmX + 1.8, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text('Demo: ', dmX + 13, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  const dmTxt = 'huscs.vercel.app';
  doc.text(dmTxt, dmX + 40, y);
  doc.link(dmX + 40, y - 6, doc.getTextWidth(dmTxt), 8, { url: 'https://huscs.vercel.app/' });

  y += 14;

  // 2. Section: PROFILE / SUMMARY
  y = drawSectionHeader('PROFILE', y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  const profileLines = doc.splitTextToSize(
    "Curious, analytical, and results-driven Computer Science graduate from Hawassa University (CGPA: 3.78 / 4.00, Great Distinction) with solid expertise in full-stack web engineering, enterprise computer networking, relational database systems, and applied artificial intelligence. Proven track record architecting mission-critical platforms, including campus-wide clearance automation (huscs.vercel.app), biometric national identity processing, and clinical AI disease diagnostics. Passionate about solving complex software engineering challenges, maintaining high security standards, and continuously delivering scalable technological solutions.",
    contentWidth
  );
  doc.text(profileLines, margin, y);
  y += profileLines.length * 9.8 + 6;

  // 3. Section: EDUCATION & ACADEMIC DISTINCTION
  y = drawSectionHeader('EDUCATION', y);

  const colDateX = margin;
  const colContentX = 135;

  // Date column
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('10/2020 - 07/2024', colDateX, y);

  // Content column
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('Hawassa University', colContentX, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
  doc.text(' — Hawassa, Ethiopia', colContentX + doc.getTextWidth('Hawassa University'), y);
  y += 10;

  // Degree
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.circle(colContentX + 2.5, y - 2.5, 1.8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.text('Bachelor of Science Degree in Computer Science', colContentX + 8, y);
  y += 9.5;

  // Honors & Coursework
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('Graduation Honor: Great Distinction  •  CGPA: 3.78 / 4.00', colContentX + 8, y);
  y += 9;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.2);
  doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
  doc.text('Key Coursework: Data Structures & Algorithms, Network Routing & Switching, Relational Databases, Operating Systems, Software Engineering', colContentX + 8, y);
  y += 13;

  // 4. Section: WORK EXPERIENCE (with timeline and orb nodes)
  y = drawSectionHeader('EXPERIENCE', y);

  // Helper to draw an experience item with circular orb node
  const drawExpItem = (
    period: string,
    company: string,
    location: string,
    role: string,
    bulletPoints: string[]
  ): void => {
    // Left date
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(period, colDateX, y);

    // Orb node
    doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.circle(colContentX - 6, y - 2.5, 2.8, 'F');
    doc.setFillColor(255, 255, 255);
    doc.circle(colContentX - 6, y - 2.5, 1.2, 'F');

    // Company & Location
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(company, colContentX, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
    doc.text(` — ${location}`, colContentX + doc.getTextWidth(company), y);
    y += 9.5;

    // Role
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.text(role, colContentX, y);
    y += 9;

    // Bullet points
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    bulletPoints.forEach((bp) => {
      doc.setFillColor(charcoal[0], charcoal[1], charcoal[2]);
      doc.circle(colContentX + 2, y - 2.5, 1.4, 'F');
      const bpLines = doc.splitTextToSize(bp, contentWidth - (colContentX - margin) - 8);
      doc.text(bpLines, colContentX + 7, y);
      y += bpLines.length * 8.8 + 2;
    });

    y += 4;
  };

  // Job 1: Addis MESOB
  drawExpItem(
    '03/2026 - Present',
    'Addis MESOB',
    'Addis Ababa, Ethiopia',
    'Software Administrator & Full-Stack Developer',
    [
      'Administrating enterprise softwares, automating administrative workflows, and ensuring high system uptime.',
      'Supervising database operations, user authentication protocols, and system-wide security policies.'
    ]
  );

  // Job 2: Innova Tech Solution
  drawExpItem(
    '05/2025 - 11/2025',
    'Innova Tech Solution',
    'Addis Ababa, Ethiopia',
    'Software Developer',
    [
      'Developed responsive web applications with React, Node.js, and TypeScript; architected RESTful APIs and UI components.',
      'Collaborated on database integration (MySQL/PostgreSQL), state management, and continuous feature deployment.'
    ]
  );

  // Job 3: Ethiotelecom
  drawExpItem(
    '07/2024 - 03/2025',
    'Ethiotelecom',
    'Addis Ababa, Ethiopia',
    'National ID (NID) Systems Specialist',
    [
      'Managed end-to-end customer identity verification, biometric data validation, approval/rejection queues, and system data correction.',
      'Ensured high-accuracy customer records processing and seamless bulk data uploads to national identity registers.'
    ]
  );

  // Job 4: Cooperative Bank of Oromia (COOP)
  drawExpItem(
    '03/2024 - 06/2024',
    'Cooperative Bank of Oromia (COOP)',
    'Addis Ababa, Ethiopia',
    'Network & Systems Engineering Intern',
    [
      'Hands-on network installation, enterprise Cisco routing and switching configuration, and inter-VLAN management.',
      'Assisted banking operations in transaction logging management, mobile banking verification, and IT infrastructure support.'
    ]
  );

  y += 2;

  // 5. Page 1 Bottom: Two-Column Split
  // Left: SOFT SKILLS (with bullets) & LANGUAGES (with 5-dot Orb rating indicators)
  // Right: HARD SKILLS (with 5-dot rating indicators) & CERTIFICATIONS & HONORS
  const splitW = 250;
  const colRightX = 295;
  const colRightW = pageWidth - margin - colRightX;

  drawSectionHeader('SOFT SKILLS', y, splitW, margin);
  drawSectionHeader('HARD SKILLS (TECHNICAL)', y, colRightW, colRightX);
  y += 12;

  const bStartY = y;

  // Left: Soft Skills
  let sY = bStartY;
  const softSkills = [
    'Good communication - written and oral skill',
    'Creativity and Problem Solving Skill',
    'Team Work and Collaborative Mindset',
    'Excellent conceptual and analytical skill',
    'Effective interpersonal and organizational skill',
    'High Flexibility, Resilience and Adaptability'
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  softSkills.forEach((trait) => {
    doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.circle(margin + 3, sY - 2.5, 1.8, 'F');
    doc.text(trait, margin + 9, sY);
    sY += 10.5;
  });

  // Right: Hard Skills with 5-dot Orb indicators
  let hY = bStartY;
  const hardSkillsWithRatings = [
    { name: 'HTML5, CSS3, JavaScript (ES6+), TypeScript', dots: 5 },
    { name: 'React 18, Angular, Bootstrap, Tailwind CSS, jQuery', dots: 5 },
    { name: 'Node.js, Express, Python, Java, PHP, C++, C#', dots: 4 },
    { name: 'Networking - Cisco Routing, Switching, VLANs, OSPF', dots: 5 },
    { name: 'Databases - MySQL, PostgreSQL, Oracle DB & Security', dots: 5 },
    { name: 'System & Network Administration, Security Audits', dots: 4 }
  ];

  hardSkillsWithRatings.forEach((hs) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(hs.name, colRightX, hY);

    // 5 rating dots
    const dX = colRightX + colRightW - 42;
    for (let d = 0; d < 5; d++) {
      if (d < hs.dots) {
        doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
        doc.circle(dX + d * 8, hY - 2.5, 2.2, 'F');
      } else {
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.6);
        doc.circle(dX + d * 8, hY - 2.5, 2.2, 'S');
      }
    }
    hY += 10.5;
  });

  y = Math.max(sY, hY) + 4;

  // Languages (Left) & Certifications (Right)
  drawSectionHeader('LANGUAGES', y, splitW, margin);
  drawSectionHeader('CERTIFICATES & HONORS', y, colRightW, colRightX);
  y += 12;

  const lStartY = y;
  let lY = lStartY;

  // Languages with 5-dot Orb meters
  const languagesList = [
    { name: 'Amharic', level: 'Native / Bilingual', dots: 5 },
    { name: 'English', level: 'Professional Working', dots: 4 },
    { name: 'Afaan Oromo', level: 'Working Proficiency', dots: 3 }
  ];

  languagesList.forEach((lang) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(lang.name, margin + 2, lY);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(mutedGray[0], mutedGray[1], mutedGray[2]);
    doc.text(`(${lang.level})`, margin + doc.getTextWidth(lang.name) + 5, lY);

    // 5 rating dots
    const dX = margin + splitW - 44;
    for (let d = 0; d < 5; d++) {
      if (d < lang.dots) {
        doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
        doc.circle(dX + d * 8, lY - 2.5, 2.2, 'F');
      } else {
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.6);
        doc.circle(dX + d * 8, lY - 2.5, 2.2, 'S');
      }
    }
    lY += 11;
  });

  // Certifications on Right
  let cY = lStartY;
  const certsList = [
    'BSc Computer Science — Great Distinction (CGPA: 3.78)',
    'Cisco CCNA — Enterprise Routing, Switching & Security',
    'Modern Full-Stack Web Development & Cloud Systems'
  ];

  certsList.forEach((cert) => {
    doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.circle(colRightX + 2.5, cY - 2.5, 1.8, 'F');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
    doc.text(cert, colRightX + 8, cY);
    cY += 11;
  });

  // GDPR Consent Clause (Page 1)
  const consentBoxY = pageHeight - 48;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.2);
  doc.setTextColor(110, 110, 110);
  const gdprClause =
    "I hereby give consent for my personal data included in my application to be processed for the purposes of the recruitment process in accordance with the Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR).";
  const gdprLines = doc.splitTextToSize(gdprClause, contentWidth - 45);
  doc.text(gdprLines, margin, consentBoxY);

  // Draw Page 1 Craft-CV Watermark Logo
  drawCraftWatermark(1, 2);

  // =========================================================================
  // PAGE 2: CRAFT-CV ORB TEMPLATE CONTINUATION (Projects & Architecture)
  // =========================================================================
  doc.addPage();

  // Top accent subtle line
  doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.rect(margin, 18, contentWidth, 2, 'F');

  // Header Banner Page 2
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('KEFYALEW ASSEFA', margin, 36);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.text('CURRICULUM VITAE  •  KEY FEATURED PROJECTS & TECHNICAL ARCHITECTURE', margin, 46);

  doc.setDrawColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.setLineWidth(0.75);
  doc.line(margin, 50, margin + contentWidth, 50);

  let p2y = 64;

  // 1. Section: FEATURED PROJECTS & CODEBASE
  p2y = drawSectionHeader('KEY FEATURED PROJECTS & PRODUCTION CODEBASE', p2y);

  const featuredProjects = [
    {
      title: 'Hawassa University Student Clearance System (HUSCS)',
      tech: 'React 18, Node.js, Express, PostgreSQL, Tailwind CSS, REST APIs, PDF Generation',
      demo: 'https://huscs.vercel.app',
      desc: 'Architected an end-to-end campus automation system eliminating physical paper clearance bottlenecks across 9 distinct university departments. Engineered role-based authentication (RBAC), multi-tier digital sign-off approvals, tamper-evident digital clearance slip generation, and audit logging.'
    },
    {
      title: 'Human Disease Detection System (AI & Machine Learning)',
      tech: 'Python, TensorFlow, Scikit-Learn, FastAPI, React, Medical Diagnostics, CNNs',
      demo: 'https://github.com/Kefyalew-08',
      desc: 'Engineered an artificial intelligence diagnostic platform. Trained deep convolutional neural networks and classification models for clinical symptom analysis, automated risk prediction scoring, and sub-second diagnostic reporting delivered via high-performance REST APIs.'
    },
    {
      title: 'Ethiotelecom National ID (NID) Customer Platform',
      tech: 'Full-Stack Data Management, Customer Verification, Audit & Approval Workflows',
      demo: 'https://github.com/Kefyalew-08',
      desc: 'Developed high-reliability customer verification and identity management pipelines. Handled large-scale biometric and demographic records, automated approval/rejection decision workflows, real-time correction queues, and bulk system data ingestion.'
    },
    {
      title: 'Enterprise Campus Network Infrastructure & Security Architecture',
      tech: 'Cisco IOS, Hierarchical Routing & Switching, VLANs, OSPF, ACLs, Network Security',
      demo: 'https://github.com/Kefyalew-08',
      desc: 'Designed and simulated end-to-end multi-subnet campus network architectures using Cisco technologies. Configured hierarchical core/distribution/access switching, inter-VLAN routing, dynamic OSPF routing protocols, secure access control lists (ACLs), and perimeter firewall security.'
    }
  ];

  featuredProjects.forEach((proj) => {
    // Project Title & Orb Bullet
    doc.setFillColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.circle(margin + 3.5, p2y - 2.5, 2.8, 'F');
    doc.setFillColor(255, 255, 255);
    doc.circle(margin + 3.5, p2y - 2.5, 1.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(proj.title, margin + 10, p2y);

    // Live link on right (interactive clickable link!)
    if (proj.demo) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
      const linkText = proj.demo.includes('vercel') ? '[Live Demo: huscs.vercel.app]' : '[Source Repository]';
      const lW = doc.getTextWidth(linkText);
      const lX = margin + contentWidth - lW;
      doc.text(linkText, lX, p2y);
      doc.link(lX, p2y - 6, lW, 8, { url: proj.demo });
    }
    p2y += 9.5;

    // Tech stack
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
    doc.text(`Technologies: `, margin + 10, p2y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
    doc.text(proj.tech, margin + 10 + doc.getTextWidth('Technologies: '), p2y);
    p2y += 8.5;

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const splitDesc = doc.splitTextToSize(proj.desc, contentWidth - 14);
    doc.text(splitDesc, margin + 10, p2y);
    p2y += splitDesc.length * 8.8 + 8;
  });

  // 2. Section: TECHNICAL ARCHITECTURE & SYSTEMS MATRIX
  p2y = drawSectionHeader('TECHNICAL COMPETENCY & ARCHITECTURE MATRIX', p2y);

  const colCardW = (contentWidth - 12) / 2;
  const colCard2X = margin + colCardW + 12;

  // Card 1: Software & Web Systems
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(margin, p2y, colCardW, 86, 3, 3, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, p2y, colCardW, 86, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.text('SOFTWARE & WEB ENGINEERING', margin + 8, p2y + 11);
  doc.setDrawColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.setLineWidth(0.8);
  doc.line(margin + 8, p2y + 14, margin + colCardW - 8, p2y + 14);

  const card1Competencies = [
    { title: 'Frontend Stack', items: 'React 18, TypeScript, JavaScript, Tailwind CSS, Bootstrap, HTML5/CSS3' },
    { title: 'Backend & APIs', items: 'Node.js, Express, Python (FastAPI), Java, PHP, C++, C#, RESTful APIs' },
    { title: 'Architectures', items: 'MVC, Microservices, RBAC Security, Database Normalization, OOP' }
  ];

  let c1y = p2y + 24;
  card1Competencies.forEach((comp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(`• ${comp.title}: `, margin + 8, c1y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const off = margin + 8 + doc.getTextWidth(`• ${comp.title}: `);
    const lines = doc.splitTextToSize(comp.items, colCardW - (off - margin) - 6);
    doc.text(lines, off, c1y);
    c1y += lines.length * 7.6 + 4;
  });

  // Card 2: Networks, Databases & DevOps
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(colCard2X, p2y, colCardW, 86, 3, 3, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(colCard2X, p2y, colCardW, 86, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.text('NETWORKS, DATABASES & SECURITY', colCard2X + 8, p2y + 11);
  doc.setDrawColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  doc.setLineWidth(0.8);
  doc.line(colCard2X + 8, p2y + 14, colCard2X + colCardW - 8, p2y + 14);

  const card2Competencies = [
    { title: 'Computer Networks', items: 'Cisco IOS, Routing & Switching, VLANs, OSPF, Subnetting, Wireshark' },
    { title: 'Database Engines', items: 'PostgreSQL, MySQL, Oracle DB, Schema Design, Security & Indexing' },
    { title: 'DevOps & Systems', items: 'Git/GitHub, Linux (Ubuntu/Debian CLI), Docker, Vite, Postman, Shell' }
  ];

  let c2y = p2y + 24;
  card2Competencies.forEach((comp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(`• ${comp.title}: `, colCard2X + 8, c2y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const off = colCard2X + 8 + doc.getTextWidth(`• ${comp.title}: `);
    const lines = doc.splitTextToSize(comp.items, colCardW - (off - colCard2X) - 6);
    doc.text(lines, off, c2y);
    c2y += lines.length * 7.6 + 4;
  });

  p2y += 94;

  // 3. Section: DIGITAL VERIFICATION & QR CODE
  p2y = drawSectionHeader('VERIFIED DIGITAL PORTFOLIO & REPOSITORY ACCESS', p2y);

  const qrBoxW = contentWidth;
  const qrBoxH = 66;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(margin, p2y, qrBoxW, qrBoxH, 3, 3, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, p2y, qrBoxW, qrBoxH, 3, 3, 'S');

  // QR Code on Left of Card
  if (qrCodeUrl) {
    try {
      doc.addImage(qrCodeUrl, 'PNG', margin + 10, p2y + 6, 54, 54, undefined, 'FAST');
    } catch (e) {
      console.error('QR draw error:', e);
    }
  }

  // Text on Right of QR Code
  const qrTextX = margin + 74;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('INSTANT DIGITAL CV & REPOSITORY ACCESS', qrTextX, p2y + 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('Scan the QR code with any smartphone camera to launch the interactive portfolio,', qrTextX, p2y + 25);
  doc.text('test live web applications, and inspect open-source GitHub repositories.', qrTextX, p2y + 34);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(tealAccent[0], tealAccent[1], tealAccent[2]);
  const lnkLine = `GitHub: github.com/Kefyalew-08    •    LinkedIn: linkedin.com/in/kefyalew-assefa    •    Demo: huscs.vercel.app`;
  doc.text(lnkLine, qrTextX, p2y + 46);

  // Clickable links over the text
  doc.link(qrTextX + doc.getTextWidth('GitHub: '), p2y + 40, doc.getTextWidth('github.com/Kefyalew-08'), 8, { url: PERSONAL_INFO.github });
  doc.link(qrTextX + doc.getTextWidth('GitHub: github.com/Kefyalew-08    •    LinkedIn: '), p2y + 40, doc.getTextWidth('linkedin.com/in/kefyalew-assefa'), 8, { url: PERSONAL_INFO.linkedin });
  doc.link(qrTextX + doc.getTextWidth('GitHub: github.com/Kefyalew-08    •    LinkedIn: linkedin.com/in/kefyalew-assefa    •    Demo: '), p2y + 40, doc.getTextWidth('huscs.vercel.app'), 8, { url: 'https://huscs.vercel.app/' });

  // Page 2 GDPR Consent Statement
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.2);
  doc.setTextColor(110, 110, 110);
  doc.text(gdprLines, margin, pageHeight - 48);

  // Draw Page 2 Craft-CV Watermark Logo
  drawCraftWatermark(2, 2);
}

/**
 * =========================================================================
 * 1. EXECUTIVE TECH TEMPLATE (Modern 2-Page Flagship Tech CV)
 * =========================================================================
 */
export function buildExecutiveTemplate(doc: jsPDF, qrCodeUrl: string | null = null): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 32;
  const contentWidth = pageWidth - margin * 2;

  // Modern Palette
  const slateDark = [15, 23, 42];     // #0f172a
  const indigo = [79, 70, 229];       // #4f46e5
  const cyan = [14, 165, 233];        // #0ea5e9
  const cyanLight = [56, 189, 248];   // #38bdf8
  const emerald = [16, 185, 129];     // #10b981
  const bodyText = [51, 65, 85];      // #334155
  const mutedText = [100, 116, 139];  // #64748b
  const cardBg = [248, 250, 252];     // #f8fafc
  const borderLine = [226, 232, 240]; // #e2e8f0

  // ==========================================
  // PAGE 1: HEADER, SUMMARY, EXPERIENCE, EDUCATION
  // ==========================================

  // Top vibrant accent stripe
  doc.setFillColor(indigo[0], indigo[1], indigo[2]);
  doc.rect(0, 0, pageWidth, 4, 'F');

  // Header Banner Dark Slate
  const headerH = 104;
  doc.setFillColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.rect(0, 4, pageWidth, headerH, 'F');

  // Decorative subtle inner border
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(1);
  doc.line(0, headerH + 4, pageWidth, headerH + 4);

  // Candidate Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text(PERSONAL_INFO.name.toUpperCase(), margin, 32);

  // Subtitle / Professional Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('FULL-STACK DEVELOPER  •  COMPUTER SCIENTIST  •  NETWORK SPECIALIST', margin, 45);

  // Contact Grid inside Header
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);

  // Row 1
  doc.text(`Location: ${PERSONAL_INFO.location}`, margin, 60);
  doc.text(`Phone: ${PERSONAL_INFO.phone}`, margin + 160, 60);

  // Row 2
  doc.text(`DOB: ${PERSONAL_INFO.dob}`, margin, 73);
  doc.text(`Email: ${PERSONAL_INFO.email}`, margin + 160, 73);

  // Row 3 (Interactive Clickable Links)
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  const linkedinText = `LinkedIn: ${PERSONAL_INFO.linkedin.replace('https://', '')}`;
  doc.text(linkedinText, margin, 86);
  doc.link(margin, 78, 190, 10, { url: PERSONAL_INFO.linkedin });

  const githubText = `GitHub: ${PERSONAL_INFO.github.replace('https://', '')}`;
  doc.text(githubText, margin, 99);
  doc.link(margin, 91, 150, 10, { url: PERSONAL_INFO.github });

  // Profile Photo on Top Right
  const photoSize = 74;
  const photoX = pageWidth - margin - photoSize;
  const photoY = 17;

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

  // --- START PAGE 1 CONTENT ---
  let y = 124;

  // 1. PROFESSIONAL SUMMARY
  y = drawModernSectionHeader(doc, 'Professional Summary', margin, y, contentWidth, indigo, slateDark);

  const splitBio = doc.splitTextToSize(PERSONAL_INFO.bio, contentWidth - 20);
  const bioBoxH = splitBio.length * 9.8 + 10;

  doc.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  doc.roundedRect(margin, y, contentWidth, bioBoxH, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, bioBoxH, 4, 4, 'S');

  // Left accent bar
  doc.setFillColor(indigo[0], indigo[1], indigo[2]);
  doc.roundedRect(margin, y, 3, bioBoxH, 1.5, 1.5, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text(splitBio, margin + 10, y + 10);
  y += bioBoxH + 14;

  // 2. WORK & PROFESSIONAL EXPERIENCE
  y = drawModernSectionHeader(doc, 'Professional Work Experience', margin, y, contentWidth, indigo, slateDark);

  EXPERIENCE.forEach((exp, idx) => {
    const itemStartY = y;
    
    // Company Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(exp.company, margin, y);

    // Role
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(indigo[0], indigo[1], indigo[2]);
    const companyWidth = doc.getTextWidth(exp.company);
    doc.text(`—  ${exp.role}`, margin + companyWidth + 6, y);

    // Period pill on right
    const periodText = exp.period;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    const periodW = doc.getTextWidth(periodText) + 12;
    const periodX = pageWidth - margin - periodW;

    doc.setFillColor(241, 245, 249);
    doc.roundedRect(periodX, y - 8, periodW, 11, 2, 2, 'F');
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(periodText, periodX + 6, y);
    y += 11;

    // Bullet points
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);

    exp.description.forEach((desc) => {
      const splitDesc = doc.splitTextToSize(`•  ${desc}`, contentWidth - 10);
      doc.text(splitDesc, margin + 4, y);
      y += splitDesc.length * 9.2;
    });

    // Tech stack pill tags
    if (exp.technologies && exp.technologies.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
      const techStr = `Stack: ${exp.technologies.join('  •  ')}`;
      doc.text(techStr, margin + 6, y + 2);
      y += 10;
    }

    y += idx < EXPERIENCE.length - 1 ? 5 : 8;
  });

  y += 4;

  // 3. EDUCATION & ACADEMIC DISTINCTION
  y = drawModernSectionHeader(doc, 'Education & Academic Distinction', margin, y, contentWidth, indigo, slateDark);

  const edu = EDUCATION[0];
  const eduCardH = 46;

  doc.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  doc.roundedRect(margin, y, contentWidth, eduCardH, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, eduCardH, 4, 4, 'S');

  // Institution & Location
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text(edu.institution, margin + 10, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text(`${edu.location}  |  ${edu.period}`, margin + 140, y + 13);

  // Degree
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text(`${edu.degree} in ${edu.field}`, margin + 10, y + 26);

  // GPA Badge (Emerald Distinction)
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(margin + 175, y + 18, 140, 11, 2, 2, 'F');
  doc.setDrawColor(167, 243, 208);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin + 175, y + 18, 140, 11, 2, 2, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(5, 150, 105);
  doc.text(`GPA: ${edu.gpa} (Great Distinction)`, margin + 182, y + 26);

  // Key Coursework tags
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  const coursesText = `Coursework: ${edu.coursework.slice(0, 6).join(' • ')}`;
  const splitCourses = doc.splitTextToSize(coursesText, contentWidth - 20);
  doc.text(splitCourses, margin + 10, y + 38);

  // Draw Page 1 Footer
  drawPageFooter(doc, 1, 2);

  // ==========================================
  // PAGE 2: PROJECTS, SKILLS, CERTIFICATIONS, QR VERIFICATION
  // ==========================================
  doc.addPage();

  // Top accent bar
  doc.setFillColor(indigo[0], indigo[1], indigo[2]);
  doc.rect(0, 0, pageWidth, 3, 'F');

  // Compact Header continuation banner
  const subHeaderH = 34;
  doc.setFillColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.rect(0, 3, pageWidth, subHeaderH, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(`${PERSONAL_INFO.name.toUpperCase()} — CURRICULUM VITAE`, margin, 18);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text(`Full-Stack Developer • Computer Scientist  |  Portfolio: ${PERSONAL_INFO.github.replace('https://', '')}`, margin, 29);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.text(`Page 2 of 2`, pageWidth - margin - 40, 24);

  let y2 = 52;

  // 4. FEATURED TECHNICAL PROJECTS
  y2 = drawModernSectionHeader(doc, 'Key Featured Technical Projects', margin, y2, contentWidth, indigo, slateDark);

  // Select top 4 high-impact projects including Clearance System and Human Disease Detection
  const featuredProjects = Array.from(
    new Map(
      [
        PROJECTS.find(p => p.id === 'hu-student-clearance') || PROJECTS[0],
        PROJECTS.find(p => p.id === 'telecom-portal') || PROJECTS[1],
        PROJECTS.find(p => p.id === 'human-disease-detection') || PROJECTS[4],
        PROJECTS.find(p => p.id === 'cyber-scanner') || PROJECTS[3]
      ]
        .filter(Boolean)
        .map(p => [p!.id, p!])
    ).values()
  );

  featuredProjects.forEach((proj) => {
    if (!proj) return;

    // Project Title & Type
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`•  ${proj.title}`, margin + 2, y2);

    // Live link if present
    if (proj.liveUrl) {
      const linkText = '[Live Demo: huscs.vercel.app]';
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(cyan[0], cyan[1], cyan[2]);
      const linkW = doc.getTextWidth(linkText);
      const linkX = pageWidth - margin - linkW;
      doc.text(linkText, linkX, y2);
      doc.link(linkX, y2 - 7, linkW, 9, { url: proj.liveUrl });
    } else if (proj.githubUrl) {
      const linkText = '[View Source Code]';
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(indigo[0], indigo[1], indigo[2]);
      const linkW = doc.getTextWidth(linkText);
      const linkX = pageWidth - margin - linkW;
      doc.text(linkText, linkX, y2);
      doc.link(linkX, y2 - 7, linkW, 9, { url: proj.githubUrl });
    }
    y2 += 10;

    // Project Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const splitDesc = doc.splitTextToSize(proj.shortDescription, contentWidth - 14);
    doc.text(splitDesc, margin + 8, y2);
    y2 += splitDesc.length * 9;

    // Tech Tags
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(indigo[0], indigo[1], indigo[2]);
    doc.text(`Tech: ${proj.tags.join('  •  ')}`, margin + 8, y2 + 1);
    y2 += 12;
  });

  y2 += 4;

  // 5. TECHNICAL SKILLS MATRIX
  y2 = drawModernSectionHeader(doc, 'Technical Skills & Competencies', margin, y2, contentWidth, indigo, slateDark);

  const colW = (contentWidth - 12) / 2;

  // Left Card: Frontend & Backend
  doc.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  doc.roundedRect(margin, y2, colW, 96, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y2, colW, 96, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text('SOFTWARE & WEB ENGINEERING', margin + 8, y2 + 12);
  doc.setDrawColor(indigo[0], indigo[1], indigo[2]);
  doc.setLineWidth(1);
  doc.line(margin + 8, y2 + 15, margin + colW - 8, y2 + 15);

  const skillsLeft = [
    { cat: 'Frontend', val: 'React, TypeScript, JavaScript, HTML5/CSS3, Angular, Tailwind CSS, Bootstrap, jQuery' },
    { cat: 'Backend', val: 'Node.js, Python, Java, C++, C#, PHP, Express, RESTful APIs' },
    { cat: 'Architecture', val: 'MVC Pattern, RBAC Security, Database Normalization, Object-Oriented Design' }
  ];

  let leftY = y2 + 25;
  skillsLeft.forEach((s) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(indigo[0], indigo[1], indigo[2]);
    doc.text(`• ${s.cat}:`, margin + 8, leftY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const off = doc.getTextWidth(`• ${s.cat}: `) + margin + 8;
    const splitV = doc.splitTextToSize(s.val, colW - (off - margin) - 6);
    doc.text(splitV, off, leftY);
    leftY += splitV.length * 8.5 + 4;
  });

  // Right Card: Networking, Databases & Systems
  const rightX = margin + colW + 12;
  doc.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  doc.roundedRect(rightX, y2, colW, 96, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(rightX, y2, colW, 96, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text('NETWORKS, DATABASES & SECURITY', rightX + 8, y2 + 12);
  doc.setDrawColor(cyan[0], cyan[1], cyan[2]);
  doc.setLineWidth(1);
  doc.line(rightX + 8, y2 + 15, rightX + colW - 8, y2 + 15);

  const skillsRight = [
    { cat: 'Networks', val: 'Routing & Switching, Cisco Packet Tracer, VLANs, Network Automation & Protocols' },
    { cat: 'Databases', val: 'MySQL, Oracle DB, Schema Design, Performance Tuning, NID Data Integrity' },
    { cat: 'Security', val: 'Threat Mitigation, Linux/Windows Admin, OWASP Security Audits' }
  ];

  let rightY = y2 + 25;
  skillsRight.forEach((s) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(cyan[0], cyan[1], cyan[2]);
    doc.text(`• ${s.cat}:`, rightX + 8, rightY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
    const off = doc.getTextWidth(`• ${s.cat}: `) + rightX + 8;
    const splitV = doc.splitTextToSize(s.val, colW - (off - rightX) - 6);
    doc.text(splitV, off, rightY);
    rightY += splitV.length * 8.5 + 4;
  });

  y2 += 106;

  // 6. VERIFIED CERTIFICATIONS
  y2 = drawModernSectionHeader(doc, 'Verified Certifications & Accreditations', margin, y2, contentWidth, indigo, slateDark);

  CERTIFICATES_LIST.slice(0, 5).forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`•  ${cert.title}`, margin + 2, y2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
    const titleW = doc.getTextWidth(`•  ${cert.title}`);
    doc.text(`—  ${cert.issuer}`, margin + 2 + titleW + 6, y2);

    if (cert.link) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(cyan[0], cyan[1], cyan[2]);
      const verifyTxt = '[Verify Credential]';
      const verifyW = doc.getTextWidth(verifyTxt);
      const verifyX = pageWidth - margin - verifyW;
      doc.text(verifyTxt, verifyX, y2);
      doc.link(verifyX, y2 - 7, verifyW, 9, { url: cert.link });
    }
    y2 += 11;
  });

  y2 += 4;

  // 7. INTERACTIVE PORTFOLIO & QR CODE VERIFICATION CARD
  const qrCardH = 50;
  doc.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  doc.roundedRect(margin, y2, contentWidth, qrCardH, 4, 4, 'F');
  doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y2, contentWidth, qrCardH, 4, 4, 'S');

  // Left side QR Code if available
  const qrSize = 40;
  const qrX = margin + 8;
  const qrY = y2 + 5;

  if (qrCodeUrl) {
    try {
      doc.addImage(qrCodeUrl, 'PNG', qrX, qrY, qrSize, qrSize, undefined, 'FAST');
    } catch (e) {
      console.error('Error adding QR code:', e);
    }
  }

  // Text on right of QR
  const qrTextX = margin + qrSize + 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text('LIVE PORTFOLIO & INTERACTIVE DEMOS', qrTextX, y2 + 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(bodyText[0], bodyText[1], bodyText[2]);
  doc.text('Scan the QR code with any smartphone camera or click below to test live interactive project demos,', qrTextX, y2 + 26);
  doc.text('explore software architecture blueprints, and verify digital credentials:', qrTextX, y2 + 36);

  // Clickable link
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  const liveUrlText = `https://github.com/Kefyalew-08`;
  doc.text(liveUrlText, qrTextX, y2 + 45);
  doc.link(qrTextX, y2 + 38, doc.getTextWidth(liveUrlText), 9, { url: PERSONAL_INFO.github });

  // Draw Page 2 Footer
  drawPageFooter(doc, 2, 2);
}

/**
 * =========================================================================
 * 2. TWO-COLUMN MODERN SWISS TEMPLATE (Silicon Valley Sidebar)
 * =========================================================================
 */
export function buildTwoColumnTemplate(doc: jsPDF, qrCodeUrl: string | null = null): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const sidebarW = 184;
  const mainMargin = 20;
  const mainX = sidebarW + mainMargin;
  const mainW = pageWidth - mainX - 22;

  const slateDark = [15, 23, 42];     // #0f172a
  const indigo = [79, 70, 229];       // #4f46e5
  const cyanLight = [56, 189, 248];   // #38bdf8
  const cyan = [14, 165, 233];        // #0ea5e9
  const textDark = [30, 41, 59];      // #1e293b
  const textMuted = [100, 116, 139];  // #64748b
  const borderLine = [226, 232, 240]; // #e2e8f0

  // Draw Sidebar Background
  doc.setFillColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.rect(0, 0, sidebarW, pageHeight, 'F');

  // Sidebar Accent Stripe
  doc.setFillColor(indigo[0], indigo[1], indigo[2]);
  doc.rect(0, 0, 4, pageHeight, 'F');

  // 1. Sidebar Profile Photo
  const photoSize = 74;
  const photoX = (sidebarW - photoSize) / 2;
  const photoY = 24;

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
  let sideY = 114;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('CONTACT DETAILS', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.setLineWidth(0.75);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 13;

  const contacts = [
    { label: 'Location', val: PERSONAL_INFO.location },
    { label: 'Primary Phone', val: '+251 989 936 514' },
    { label: 'Alternate Phone', val: '+251 955 526 514' },
    { label: 'DOB', val: PERSONAL_INFO.dob },
    { label: 'Email', val: PERSONAL_INFO.email }
  ];

  contacts.forEach((c) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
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
  doc.setFontSize(6.8);
  doc.setTextColor(148, 163, 184);
  doc.text('PROFILES & CODE', 14, sideY);
  sideY += 9;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('• LinkedIn Profile', 14, sideY);
  doc.link(14, sideY - 7, sidebarW - 28, 9, { url: PERSONAL_INFO.linkedin });
  sideY += 11;

  doc.text('• GitHub Repositories', 14, sideY);
  doc.link(14, sideY - 7, sidebarW - 28, 9, { url: PERSONAL_INFO.github });
  sideY += 16;

  // Sidebar Core Proficiencies
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('CORE PROFICIENCIES', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 13;

  const proficiencies = [
    { name: 'Full-Stack Web (React/Node)', pct: 0.94 },
    { name: 'Programming (Python/Java/C++)', pct: 0.90 },
    { name: 'Relational DBs (MySQL/Oracle)', pct: 0.92 },
    { name: 'Networks & Protocols', pct: 0.92 },
    { name: 'System Security & Linux', pct: 0.88 }
  ];

  proficiencies.forEach((p) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(241, 245, 249);
    doc.text(p.name, 14, sideY);

    const barW = sidebarW - 28;
    const barH = 3.5;
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(14, sideY + 3, barW, barH, 1, 1, 'F');

    doc.setFillColor(indigo[0], indigo[1], indigo[2]);
    doc.roundedRect(14, sideY + 3, barW * p.pct, barH, 1, 1, 'F');
    sideY += 14;
  });

  // Sidebar Languages
  sideY += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.text('LANGUAGES', 14, sideY);
  doc.setDrawColor(cyanLight[0], cyanLight[1], cyanLight[2]);
  doc.line(14, sideY + 2, sidebarW - 14, sideY + 2);
  sideY += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(241, 245, 249);
  doc.text('• English — Professional Working', 14, sideY);
  sideY += 10;
  doc.text('• Amharic — Native / Bilingual', 14, sideY);
  sideY += 18;

  // Sidebar QR Code
  if (qrCodeUrl) {
    try {
      const qrSize = 48;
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
  let mainY = 28;

  // Candidate Name & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text(PERSONAL_INFO.name.toUpperCase(), mainX, mainY);
  mainY += 13;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text('FULL-STACK DEVELOPER  •  COMPUTER SCIENTIST  •  NETWORKS', mainX, mainY);
  mainY += 16;

  function drawMainHeader(title: string) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(title.toUpperCase(), mainX, mainY);

    doc.setDrawColor(indigo[0], indigo[1], indigo[2]);
    doc.setLineWidth(1.5);
    doc.line(mainX, mainY + 3, mainX + 26, mainY + 3);

    doc.setDrawColor(borderLine[0], borderLine[1], borderLine[2]);
    doc.setLineWidth(0.5);
    doc.line(mainX + 28, mainY + 3, pageWidth - 20, mainY + 3);
    mainY += 13;
  }

  // 1. Profile Summary
  drawMainHeader('Professional Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(51, 65, 85);
  const splitBio = doc.splitTextToSize(PERSONAL_INFO.bio, mainW);
  doc.text(splitBio, mainX, mainY);
  mainY += splitBio.length * 9.5 + 8;

  // 2. Education
  drawMainHeader('Education & Academic Distinction');
  const edu = EDUCATION[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text(edu.institution, mainX, mainY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(`${edu.location}  |  ${edu.period}`, pageWidth - 20 - 110, mainY);
  mainY += 10;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text(`${edu.degree} in ${edu.field}`, mainX, mainY);

  // GPA Badge
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(mainX + 160, mainY - 8, 125, 11, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(5, 150, 105);
  doc.text(`GPA: ${edu.gpa} (Great Distinction)`, mainX + 165, mainY);
  mainY += 15;

  // 3. Work Experience (all 3 roles)
  drawMainHeader('Work & Practical Experience');
  EXPERIENCE.forEach((exp, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(exp.company, mainX, mainY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(indigo[0], indigo[1], indigo[2]);
    const off = doc.getTextWidth(exp.company) + 5;
    doc.text(`— ${exp.role}`, mainX + off, mainY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(exp.period, pageWidth - 20 - 85, mainY);
    mainY += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    exp.description.forEach((d) => {
      const splitD = doc.splitTextToSize(`• ${d}`, mainW - 4);
      doc.text(splitD, mainX + 2, mainY);
      mainY += splitD.length * 8.6;
    });
    mainY += idx < EXPERIENCE.length - 1 ? 4 : 7;
  });

  // 4. Featured Projects
  drawMainHeader('Featured Technical Projects');
  const topProjects = [
    PROJECTS.find(p => p.id === 'hu-student-clearance') || PROJECTS[0],
    PROJECTS.find(p => p.id === 'human-disease-detection') || PROJECTS[4]
  ];

  topProjects.forEach((proj) => {
    if (!proj) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`• ${proj.title}`, mainX, mainY);

    if (proj.liveUrl) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(cyan[0], cyan[1], cyan[2]);
      const linkTxt = '[Live: huscs.vercel.app]';
      const linkX = pageWidth - 20 - doc.getTextWidth(linkTxt);
      doc.text(linkTxt, linkX, mainY);
      doc.link(linkX, mainY - 6, 25, 8, { url: proj.liveUrl });
    }
    mainY += 9;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(51, 65, 85);
    const splitDesc = doc.splitTextToSize(proj.shortDescription, mainW - 4);
    doc.text(splitDesc, mainX + 6, mainY);
    mainY += splitDesc.length * 8.2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(indigo[0], indigo[1], indigo[2]);
    doc.text(`Tech: ${proj.tags.join(' • ')}`, mainX + 6, mainY + 2);
    mainY += 10;
  });

  // 5. Certifications
  drawMainHeader('Certifications & Verified Credentials');
  CERTIFICATES_LIST.slice(0, 4).forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`• ${cert.title} (${cert.issuer})`, mainX, mainY);

    if (cert.link) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(cyan[0], cyan[1], cyan[2]);
      const linkTxt = '[Verify]';
      const linkX = pageWidth - 20 - doc.getTextWidth(linkTxt);
      doc.text(linkTxt, linkX, mainY);
      doc.link(linkX, mainY - 6, 25, 8, { url: cert.link });
    }
    mainY += 10;
  });
}

/**
 * =========================================================================
 * 3. CLEAN MINIMALIST ATS TEMPLATE (High ATS Scannability 1-Page Masterpiece)
 * =========================================================================
 */
export function buildMinimalistTemplate(doc: jsPDF): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;

  const dark = [15, 23, 42];
  const indigo = [79, 70, 229];
  const muted = [100, 116, 139];
  const body = [51, 65, 85];
  const line = [203, 213, 225];

  // Header Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.text(PERSONAL_INFO.name.toUpperCase(), margin, 36);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text('FULL-STACK DEVELOPER  •  COMPUTER SCIENTIST  •  NETWORK SPECIALIST', margin, 49);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`${PERSONAL_INFO.location}   |   ${PERSONAL_INFO.phone}   |   ${PERSONAL_INFO.email}`, margin, 61);
  doc.text(`LinkedIn: ${PERSONAL_INFO.linkedin}   |   GitHub: ${PERSONAL_INFO.github}`, margin, 72);

  // Divider
  doc.setDrawColor(line[0], line[1], line[2]);
  doc.setLineWidth(1);
  doc.line(margin, 82, pageWidth - margin, 82);

  let y = 98;

  function section(title: string) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(indigo[0], indigo[1], indigo[2]);
    doc.setLineWidth(1.5);
    doc.line(margin, y + 3, margin + 28, y + 3);
    doc.setDrawColor(line[0], line[1], line[2]);
    doc.setLineWidth(0.5);
    doc.line(margin + 30, y + 3, pageWidth - margin, y + 3);
    y += 14;
  }

  // Profile
  section('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(body[0], body[1], body[2]);
  const bio = doc.splitTextToSize(PERSONAL_INFO.bio, contentWidth);
  doc.text(bio, margin, y);
  y += bio.length * 9.5 + 8;

  // Education
  section('Education & Academic Distinction');
  const edu = EDUCATION[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.text(edu.institution, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(`${edu.location} (${edu.period})`, pageWidth - margin - 110, y);
  y += 10;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text(`${edu.degree} in ${edu.field} — GPA: ${edu.gpa} (Great Distinction)`, margin, y);
  y += 14;

  // Experience
  section('Work Experience');
  EXPERIENCE.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`${exp.company} — ${exp.role}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text(exp.period, pageWidth - margin - 85, y);
    y += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(body[0], body[1], body[2]);
    exp.description.forEach((d) => {
      const splitD = doc.splitTextToSize(`• ${d}`, contentWidth - 6);
      doc.text(splitD, margin + 4, y);
      y += splitD.length * 8.8;
    });
    y += 5;
  });

  // Key Projects
  section('Featured Projects');
  const clearanceProj = PROJECTS.find(p => p.id === 'hu-student-clearance') || PROJECTS[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.text(`• ${clearanceProj.title}`, margin + 4, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(indigo[0], indigo[1], indigo[2]);
  doc.text(`[Live: huscs.vercel.app]`, pageWidth - margin - 90, y);
  doc.link(pageWidth - margin - 90, y - 6, 90, 8, { url: clearanceProj.liveUrl || 'https://huscs.vercel.app/' });
  y += 9;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(body[0], body[1], body[2]);
  const clrDesc = doc.splitTextToSize(clearanceProj.shortDescription, contentWidth - 10);
  doc.text(clrDesc, margin + 8, y);
  y += clrDesc.length * 8.5 + 4;

  // Skills
  section('Technical Competencies');
  SKILL_CATEGORIES.forEach((cat) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`• ${cat.name}:`, margin + 4, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(body[0], body[1], body[2]);
    const skillList = cat.skills.map((s) => s.name).join(', ');
    const off = doc.getTextWidth(`• ${cat.name}: `) + margin + 4;
    const splitS = doc.splitTextToSize(skillList, pageWidth - margin - off);
    doc.text(splitS, off, y);
    y += splitS.length * 8.5 + 3;
  });

  // Certifications
  y += 2;
  section('Certifications');
  CERTIFICATES_LIST.slice(0, 4).forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(dark[0], dark[1], dark[2]);
    doc.text(`• ${cert.title} — ${cert.issuer}`, margin + 4, y);
    if (cert.link) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(indigo[0], indigo[1], indigo[2]);
      const linkTxt = '[Verify]';
      const linkX = pageWidth - margin - doc.getTextWidth(linkTxt);
      doc.text(linkTxt, linkX, y);
      doc.link(linkX, y - 6, 25, 8, { url: cert.link });
    }
    y += 10;
  });
}

/**
 * Creates the requested Resume PDF doc with async QR code support
 * Defaults to the Craft-CV "Orb" template
 */
export async function createResumePdfDocAsync(template: ResumeTemplateType = 'orb'): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const [qrCodeUrl, circularAvatarUrl] = await Promise.all([
    generateQrCodeUrl(),
    generateCircularAvatarUrl()
  ]);

  if (template === 'two_column') {
    buildTwoColumnTemplate(doc, qrCodeUrl);
  } else if (template === 'minimalist') {
    buildMinimalistTemplate(doc);
  } else if (template === 'executive') {
    buildExecutiveTemplate(doc, qrCodeUrl);
  } else {
    // Default & Exclusive flagship: Craft-CV "Orb" Template
    buildCraftCvOrbTemplate(doc, qrCodeUrl, circularAvatarUrl);
  }

  return doc;
}

/**
 * Synchronous PDF doc builder for immediate legacy use
 */
export function createResumePdfDoc(template: ResumeTemplateType = 'orb'): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  if (template === 'two_column') {
    buildTwoColumnTemplate(doc, null);
  } else if (template === 'minimalist') {
    buildMinimalistTemplate(doc);
  } else if (template === 'executive') {
    buildExecutiveTemplate(doc, null);
  } else {
    // Default & Exclusive flagship: Craft-CV "Orb" Template
    buildCraftCvOrbTemplate(doc, null);
  }

  return doc;
}

/**
 * Official Attached CV PDF Path
 */
export const ATTACHED_CV_PATH = '/assets/aistudio/KEFYALEW__ASSEFA_CV_3462e7ed.pdf';
export const ATTACHED_CV_FILENAME = 'KEFYALEW__ASSEFA_CV.pdf';

/**
 * Direct PDF Download - downloads the attached official CV PDF directly
 */
export async function downloadPdfResume(template: ResumeTemplateType = 'orb'): Promise<void> {
  try {
    const link = document.createElement('a');
    link.href = ATTACHED_CV_PATH;
    link.download = ATTACHED_CV_FILENAME;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 200);
  } catch (err) {
    console.error('PDF download error, fallback to direct open:', err);
    window.open(ATTACHED_CV_PATH, '_blank');
  }
}

/**
 * Opens the attached official PDF in a new tab for preview/printing
 */
export async function openPdfInNewTab(template: ResumeTemplateType = 'orb'): Promise<void> {
  window.open(ATTACHED_CV_PATH, '_blank');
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
    projects: PROJECTS.map((p) => ({
      name: p.title,
      description: p.shortDescription,
      url: p.liveUrl || p.githubUrl,
      keywords: p.tags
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

## 🚀 Key Featured Projects
${PROJECTS.slice(0, 4).map((p) => `### **${p.title}** (${p.category.toUpperCase()})
${p.shortDescription}
- **Tech Stack**: ${p.tags.join(', ')}
${p.liveUrl ? `- **Live Demo**: [${p.liveUrl}](${p.liveUrl})` : ''}
${p.githubUrl ? `- **Source Code**: [${p.githubUrl}](${p.githubUrl})` : ''}
`).join('\n')}

---

## 🛠️ Technical Competencies
${SKILL_CATEGORIES.map((cat) => `- **${cat.name}**: ${cat.skills.map((s) => s.name).join(', ')}`).join('\n')}

---

## 📜 Verified Certifications
${CERTIFICATES_LIST.map((cert) => `- **${cert.title}** (${cert.issuer})${cert.link ? ` — [Verify Credential](${cert.link})` : ''}`).join('\n')}

---
*Generated from official modern portfolio of ${PERSONAL_INFO.name}*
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
EDUCATION & ACADEMIC DISTINCTION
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
KEY FEATURED PROJECTS
----------------------------------------------------------------------
${PROJECTS.slice(0, 4).map((p) => `Title:       ${p.title}
Description: ${p.shortDescription}
Stack:       ${p.tags.join(', ')}
${p.liveUrl ? `Live URL:    ${p.liveUrl}` : ''}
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
