import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel, BorderStyle, ShadingType, PageNumber } from 'docx';
import { writeFile } from 'node:fs/promises';

const orange = 'E97824';
const green = '35463A';
const grey = 'F1F3F1';
const today = '9 December 2026';

const cell = (text, { bold = false, shade } = {}) => new TableCell({
  shading: shade ? { type: ShadingType.CLEAR, color: shade } : undefined,
  width: { size: 33.33, type: WidthType.PERCENTAGE },
  margins: { top: 90, bottom: 90, left: 110, right: 110 },
  children: [new Paragraph({ children: [new TextRun({ text, bold, size: 19 })] })],
});

const bullet = (text) => new Paragraph({ text, style: 'List Bullet' });
const heading = (text, level = HeadingLevel.HEADING_1) => new Paragraph({ text, heading: level });

const doc = new Document({
  creator: 'Orange Offices',
  title: 'Orange Offices Implementation Report - 9 December 2026',
  description: 'Report of digital marketing, SEO, UX and analytics implementation changes.',
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    headers: { default: new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'ORANGE OFFICES  |  IMPLEMENTATION REPORT', color: '666666', size: 16 })] }) },
    footers: { default: new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Orange Offices | Confidential working report | ' }), new TextRun({ children: [PageNumber.CURRENT] })] }) },
    children: [
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: 'Implementation Report', bold: true, size: 38, color: green })] }),
      new Paragraph({ spacing: { after: 360 }, children: [new TextRun({ text: 'Digital marketing, SEO, UX, forms and analytics', size: 23, color: '555555' })] }),
      new Paragraph({ spacing: { after: 300 }, children: [new TextRun({ text: `Prepared: ${today}`, bold: true }), new TextRun({ text: '  |  Website: orangeoffices.in' })] }),
      new Paragraph({ text: 'Outcome', heading: HeadingLevel.HEADING_1 }),
      new Paragraph({ text: 'The website-side recommendations from the Orange Offices action plan were implemented and deployed. The work focused on higher-intent landing pages, shorter enquiry flows, technical SEO, measurement readiness and a documented GTM event configuration.' }),
      heading('Implementation summary'),
      new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: { top: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, bottom: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, left: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, right: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, insideHorizontal: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, insideVertical: { style: BorderStyle.SINGLE, color: 'D9D9D9' } }, rows: [
        new TableRow({ children: [cell('Workstream', { bold: true, shade: green }), cell('Result', { bold: true, shade: green }), cell('Status', { bold: true, shade: green })] }),
        new TableRow({ children: [cell('SEO landing pages'), cell('Three location and service pages published with unique copy, metadata, FAQs, forms and internal links.'), cell('Deployed')] }),
        new TableRow({ children: [cell('Lead forms'), cell('Forms shortened; Full Name replaces separate first and last name fields; labels align left of controls on desktop and stack on mobile.'), cell('Deployed')] }),
        new TableRow({ children: [cell('Analytics implementation'), cell('Site interaction events added for phone, email, WhatsApp, calculator and successful lead submissions.'), cell('Implemented')] }),
        new TableRow({ children: [cell('GTM validation'), cell('Tag Assistant confirmed custom events in the GTM data layer. A GA4 Event tag must fire for those events after the container is published.'), cell('Validation required')] }),
      ] }),
      heading('Website and SEO changes'),
      bullet('Created and deployed the Gurgaon office interiors landing page: /office-interior-designers-gurgaon/.'),
      bullet('Created and deployed the Delhi NCR commercial fit-out landing page: /commercial-office-fit-out-company-delhi-ncr/.'),
      bullet('Created and deployed the Noida office interiors landing page: /office-interior-designers-noida/.'),
      bullet('Added location-specific titles, meta descriptions, unique H1s, contextual copy, internal links, FAQs and enquiry forms.'),
      bullet('Confirmed the three pages return HTTP 200 and are included in the XML sitemap.'),
      heading('Form and conversion UX changes'),
      bullet('Replaced separate First Name and Last Name inputs with a single required Full Name field.'),
      bullet('Preserved Zoho compatibility by splitting Full Name into First Name and Last Name server-side before submitting the lead.'),
      bullet('Changed the desktop form into compact label-left/control-right rows and retained a mobile-first stacked layout.'),
      bullet('Retained validation, accessibility feedback, spam protection and enquiry context capture.'),
      heading('GA4 and GTM configuration'),
      new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: { top: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, bottom: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, left: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, right: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, insideHorizontal: { style: BorderStyle.SINGLE, color: 'D9D9D9' }, insideVertical: { style: BorderStyle.SINGLE, color: 'D9D9D9' } }, rows: [
        new TableRow({ children: [cell('Item', { bold: true, shade: green }), cell('Value / event', { bold: true, shade: green }), cell('Purpose', { bold: true, shade: green })] }),
        new TableRow({ children: [cell('GA4 Measurement ID'), cell('G-6P3THWKDVX'), cell('Orange Offices GA4 web stream')] }),
        new TableRow({ children: [cell('Primary GTM container'), cell('GTM-MCXZT8FR'), cell('Container for custom conversion events')] }),
        new TableRow({ children: [cell('Custom events'), cell('phone_click, email_click, whatsapp_click, calculator_start, generate_lead, calculator_lead'), cell('Measure engagement and qualified lead actions')] }),
        new TableRow({ children: [cell('GTM trigger'), cell('CE - Orange Offices custom events'), cell('Regex trigger for all six custom events')] }),
        new TableRow({ children: [cell('GTM event tag'), cell('GA4 - Orange Offices custom events'), cell('Sends {{Event}} and page_path to GA4')] }),
      ] }),
      heading('Analytics validation finding'),
      new Paragraph({ text: 'GA4 is receiving site traffic and page views. Tag Assistant showed phone_click and email_click in the GTM data layer, but the screenshot did not show an event-specific GA4 tag firing. Before using the events for reporting, preview and publish the GA4 Event tag, then verify its presence under Tags Fired for each custom event.' }),
      heading('Verification completed'),
      bullet('Production builds completed successfully.'),
      bullet('Automated test suite completed successfully: 3 tests passed.'),
      bullet('Website deployments completed through Cloudflare Workers.'),
      bullet('Live landing pages, form markup and sitemap entries were checked after deployment.'),
      heading('Remaining operational work'),
      bullet('Publish and verify the GTM GA4 Event tag so the six custom event names are received in GA4.'),
      bullet('Mark generate_lead and calculator_lead as GA4 key events after they first appear in the GA4 Events list.'),
      bullet('Complete controlled Zoho test submissions and reconcile the successful lead event with the CRM record.'),
      bullet('Obtain Search Console access, submit the sitemap and inspect new landing-page indexing.'),
      bullet('Obtain approval for client logos, testimonials, business statistics, pricing, delivery claims and verified project metadata before adding portfolio filters or commercial cost claims.'),
      heading('Reference'),
      new Paragraph({ text: 'Source reviewed: Orange Offices Digital Marketing, SEO & UX Action Plan. This report records implementation and validation activity completed on 9 December 2026.' }),
    ],
  }],
  styles: {
    default: { document: { run: { font: 'Times New Roman', size: 24 }, paragraph: { spacing: { after: 120, line: 264 } } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { font: 'Times New Roman', size: 38, bold: true, color: green }, paragraph: { spacing: { after: 240 } } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', run: { font: 'Times New Roman', size: 30, bold: true, color: green }, paragraph: { spacing: { before: 260, after: 110, keepNext: true } } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', run: { font: 'Times New Roman', size: 26, bold: true, color: green }, paragraph: { spacing: { before: 200, after: 90, keepNext: true } } },
    ],
  },
});

await writeFile('output/docx/Orange_Offices_Implementation_Report_2026-12-09.docx', await Packer.toBuffer(doc));
