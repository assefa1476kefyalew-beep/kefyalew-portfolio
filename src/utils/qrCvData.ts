import QRCode from 'qrcode';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, SKILL_CATEGORIES, SOFT_SKILLS, CERTIFICATES_LIST } from '../data/portfolioData';

export type QrDataType = 'digital_cv' | 'vcard' | 'text_summary';

/**
 * Returns the live digital CV web URL that opens directly to the full interactive CV
 */
export function getDigitalCvUrl(): string {
  if (typeof window !== 'undefined' && window.location) {
    const origin = window.location.origin;
    // Don't use localhost for QR code if possible, or fallback cleanly
    return `${origin}/?view=cv`;
  }
  return 'https://github.com/Kefyalew-08';
}

/**
 * Generates an RFC 2426 / vCard 3.0 formatted string containing complete CV contact and bio details.
 * When scanned by iOS/Android camera, it immediately prompts "Add to Contacts" or displays all contact & CV notes.
 */
export function generateVCardData(): string {
  const notes = [
    `🎓 EDUCATION: ${EDUCATION[0].degree} in ${EDUCATION[0].field} from ${EDUCATION[0].institution} (${EDUCATION[0].period}) - GPA: ${EDUCATION[0].gpa} (Great Distinction)`,
    `💼 EXPERIENCE: Software Developer at InnovaTech Solutions (21/05/2025-26/11/2025), Ethiotelecom (NID Specialist, 07.2024-03.2025) & Cooperative Bank of Oromia (Internship, 03.2024-06.2024)`,
    `💻 HARD SKILLS: React, JavaScript, PHP, C#, C++, Java, Python, Node.js, Routing, Switching, MySQL, Oracle DB`,
    `📜 CERTS: Cisco Network Security, Google Cyber Security, Cyber Threat Mitigation, Meta Backend Dev`,
    `🔗 GitHub: ${PERSONAL_INFO.github}`,
    `🔗 LinkedIn: ${PERSONAL_INFO.linkedin}`
  ].join('\\n\\n');

  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:Assefa;Kefyalew;;;`,
    `FN:${PERSONAL_INFO.name}`,
    `TITLE:${PERSONAL_INFO.title}`,
    `ORG:Ethiotelecom;Hawassa University Alumni`,
    `TEL;TYPE=CELL,VOICE:${PERSONAL_INFO.phone.split('/')[0].trim()}`,
    `TEL;TYPE=WORK,VOICE:${(PERSONAL_INFO.phone.split('/')[1] || '').trim()}`,
    `EMAIL;TYPE=PREF,INTERNET:${PERSONAL_INFO.email}`,
    `ADR;TYPE=HOME:;;Addis Ababa;Ethiopia;;;`,
    `URL:${PERSONAL_INFO.linkedin}`,
    `URL;TYPE=GitHub:${PERSONAL_INFO.github}`,
    `BDAY:1999-05-23`,
    `NOTE:${notes}`,
    'END:VCARD'
  ].join('\r\n');

  return vcard;
}

/**
 * Generates a full comprehensive plain-text CV that prints directly on screen when scanned
 */
export function generateTextCvSummary(): string {
  return [
    `=== ${PERSONAL_INFO.name.toUpperCase()} — CURRICULUM VITAE ===`,
    `Title: ${PERSONAL_INFO.title}`,
    `Location: ${PERSONAL_INFO.location} | DOB: ${PERSONAL_INFO.dob}`,
    `Phone: ${PERSONAL_INFO.phone}`,
    `Email: ${PERSONAL_INFO.email}`,
    `LinkedIn: ${PERSONAL_INFO.linkedin}`,
    `GitHub: ${PERSONAL_INFO.github}`,
    ``,
    `[EDUCATION]`,
    `${EDUCATION[0].degree} in ${EDUCATION[0].field}`,
    `${EDUCATION[0].institution}, ${EDUCATION[0].location} (${EDUCATION[0].period})`,
    `GPA: ${EDUCATION[0].gpa} (Great Distinction)`,
    ``,
    `[WORK EXPERIENCE]`,
    `• InnovaTech Solutions — Software Developer (21/05/2025 - 26/11/2025)`,
    `• Ethiotelecom — NID Specialist (07.2024 - 03.2025)`,
    `• Cooperative Bank of Oromia — Internship (03.2024 - 06.2024)`,
    ``,
    `[CORE SKILLS]`,
    `• Languages: JavaScript, Python, PHP, C#, C++, Java, Node.js`,
    `• Frontend & Backend: React, Angular, Bootstrap, Express`,
    `• Networking & DB: Routing, Switching, Cisco, MySQL, Oracle`,
    ``,
    `[VERIFIED CERTIFICATIONS]`,
    `• Cisco Network Security & Automation`,
    `• Google Cybersecurity Foundation`,
    `• Real-Time Cyber Threat Detection & Mitigation`,
    `• Meta Back-End Development`
  ].join('\n');
}

/**
 * Generates a high-quality base64 Data URL QR Code based on chosen format
 */
export async function generateCustomQrCode(
  type: QrDataType = 'digital_cv',
  size: number = 180
): Promise<string> {
  let content = getDigitalCvUrl();

  if (type === 'vcard') {
    content = generateVCardData();
  } else if (type === 'text_summary') {
    content = generateTextCvSummary();
  }

  try {
    return await QRCode.toDataURL(content, {
      width: size,
      margin: 1,
      errorCorrectionLevel: type === 'vcard' ? 'L' : 'M',
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    });
  } catch (err) {
    console.error('Error generating QR code:', err);
    // fallback to URL
    return await QRCode.toDataURL(getDigitalCvUrl(), {
      width: size,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    });
  }
}
