import type { IngredientItem, IngredientUnit, LabSubmission, NutritionEntry } from '../types/lab';

export const SAMPLE_DISH_IMAGE_URL = '/src/assets/images/pesto_chicken_quinoa_1798456117866.jpg';

export const INGREDIENT_UNITS: IngredientUnit[] = ['กรัม', 'ช้อนโต๊ะ', 'ช้อนชา', 'มล.', 'ฟอง'];

export const INGREDIENT_SUGGESTIONS: string[] = [
  'อกไก่ลอกหนัง',
  'ควินัวหุงสุก',
  'ซอสเพสโต้',
  'ข้าวสวย',
  'ข้าวกล้องหุงสุก',
  'ไข่ไก่',
  'หมูสับ',
  'กุ้ง',
  'ปลาแซลมอน',
  'เต้าหู้',
  'บรอกโคลี',
  'แครอท',
  'มะเขือเทศ',
  'น้ำมันมะกอก',
  'เนย',
  'น้ำปลา',
  'ซีอิ๊วขาว',
  'ซอสหอยนางรม',
  'น้ำตาลทราย',
  'นมสด',
  'อะโวคาโด',
  'เส้นพาสต้า',
  'ขนมปังโฮลวีต',
  'ผักโขม',
  'กระเทียม',
  'น้ำผึ้ง',
  'โยเกิร์ต',
  'ชีส',
];

export const NUTRITION_DB: NutritionEntry[] = [
  { keys: ['อกไก่ลอกหนัง', 'อกไก่'], kcalPer100g: 110, tbspGrams: 15, tspGrams: 5 },
  { keys: ['หมูสับ', 'เนื้อหมู', 'หมู'], kcalPer100g: 242, tbspGrams: 15, tspGrams: 5 },
  { keys: ['กุ้ง'], kcalPer100g: 99, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ปลาแซลมอน', 'แซลมอน'], kcalPer100g: 208, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ไข่ไก่', 'ไข่'], kcalPer100g: 143, tbspGrams: 15, tspGrams: 5, pieceGrams: 50 },
  { keys: ['เต้าหู้'], kcalPer100g: 76, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ข้าวกล้องหุงสุก', 'ข้าวกล้อง'], kcalPer100g: 111, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ข้าวสวย', 'ข้าว'], kcalPer100g: 130, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ควินัวหุงสุก', 'ควินัว'], kcalPer100g: 120, tbspGrams: 15, tspGrams: 5 },
  { keys: ['เส้นพาสต้า', 'สปาเกตตี', 'พาสต้า'], kcalPer100g: 158, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ขนมปังโฮลวีต', 'ขนมปัง'], kcalPer100g: 247, tbspGrams: 15, tspGrams: 5, pieceGrams: 28 },
  { keys: ['บรอกโคลี'], kcalPer100g: 34, tbspGrams: 10, tspGrams: 3.5 },
  { keys: ['แครอท'], kcalPer100g: 41, tbspGrams: 10, tspGrams: 3.5 },
  { keys: ['มะเขือเทศ'], kcalPer100g: 18, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ผักโขม', 'ผักกาด', 'ผัก'], kcalPer100g: 23, tbspGrams: 10, tspGrams: 3.5 },
  { keys: ['กระเทียม'], kcalPer100g: 149, tbspGrams: 10, tspGrams: 3.5 },
  { keys: ['น้ำมันมะกอก', 'น้ำมันพืช', 'น้ำมัน'], kcalPer100g: 884, tbspGrams: 13.5, tspGrams: 4.5 },
  { keys: ['เนย'], kcalPer100g: 717, tbspGrams: 14, tspGrams: 4.7 },
  { keys: ['ซอสเพสโต้', 'เพสโต้'], kcalPer100g: 300, tbspGrams: 15, tspGrams: 5 },
  { keys: ['น้ำปลา', 'ซีอิ๊วขาว', 'ซีอิ๊ว'], kcalPer100g: 53, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ซอสหอยนางรม', 'น้ำมันหอย'], kcalPer100g: 51, tbspGrams: 18, tspGrams: 6 },
  { keys: ['น้ำตาลทราย', 'น้ำตาล'], kcalPer100g: 387, tbspGrams: 12.5, tspGrams: 4.2 },
  { keys: ['น้ำผึ้ง'], kcalPer100g: 304, tbspGrams: 21, tspGrams: 7 },
  { keys: ['นมสด', 'นมจืด', 'นม'], kcalPer100g: 61, tbspGrams: 15, tspGrams: 5 },
  { keys: ['โยเกิร์ต'], kcalPer100g: 59, tbspGrams: 15, tspGrams: 5 },
  { keys: ['ชีส'], kcalPer100g: 402, tbspGrams: 10, tspGrams: 3.5 },
  { keys: ['อะโวคาโด'], kcalPer100g: 160, tbspGrams: 15, tspGrams: 5 },
];

export const INITIAL_INGREDIENTS: IngredientItem[] = [
  { id: 1, name: 'อกไก่ลอกหนัง', amount: 150, unit: 'กรัม', cost: 35, kcal: 165, manualKcal: false },
  { id: 2, name: 'ควินัวหุงสุก', amount: 120, unit: 'กรัม', cost: 20, kcal: 144, manualKcal: false },
  { id: 3, name: 'ซอสเพสโต้', amount: 1, unit: 'ช้อนโต๊ะ', cost: 8, kcal: 45, manualKcal: false },
];

export function estimateIngredientKcal(
  name: string,
  amount: number,
  unit: IngredientUnit
): number | null {
  const cleanName = (name || '').trim().toLowerCase();
  if (!cleanName || !Number.isFinite(amount) || amount <= 0) return null;

  const match = NUTRITION_DB.find((entry) =>
    entry.keys.some((k) => cleanName.includes(k) || k.includes(cleanName))
  );
  if (!match) return null;

  let grams = amount;
  if (unit === 'ช้อนโต๊ะ') grams = amount * match.tbspGrams;
  else if (unit === 'ช้อนชา') grams = amount * (match.tspGrams ?? match.tbspGrams / 3);
  else if (unit === 'ฟอง') grams = amount * (match.pieceGrams ?? 50);

  return Math.round((grams / 100) * match.kcalPer100g);
}

export function generateReceiptId(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = Math.floor(100 + Math.random() * 900);
  return `FL-${y}${m}${day}-${rand}`;
}

export function formatReceiptSummary(submission: LabSubmission): string {
  const ingLines = submission.ingredients
    .filter((i) => i.name.trim())
    .map((i) => `- ${i.name} ${i.amount} ${i.unit}: ฿${Number(i.cost).toFixed(2)} / ${Math.round(Number(i.kcal))} kcal`)
    .join('\n');

  return [
    `ใบเสร็จส่งงาน Food Lab (#${submission.receiptId})`,
    `เวลาบันทึก: ${submission.submittedAt}`,
    `นักเรียน: ${submission.studentName} (${submission.studentClass} เลขที่ ${submission.studentNo})`,
    `เมนู: ${submission.menuName}`,
    ingLines ? `\nวัตถุดิบ (${submission.ingredients.length} รายการ):\n${ingLines}` : '',
    `\nต้นทุนรวม: ฿${submission.totalCost.toFixed(2)} | พลังงานรวม: ${submission.totalKcal} kcal`,
    `Tasting Note: รส ${submission.tastingNote.taste}/5 · กลิ่น ${submission.tastingNote.aroma}/5 · สี ${submission.tastingNote.color}/5 · เนื้อสัมผัส ${submission.tastingNote.texture}/5 (เฉลี่ย ${submission.tastingNote.avgScore.toFixed(1)}/5)`,
    `ข้อผิดพลาด/วิธีแก้ไข: ${submission.notes}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function exportSubmissionsToCsv(submissions: LabSubmission[]): string {
  const headers = [
    'Receipt ID',
    'Submitted At',
    'Student Name',
    'Class',
    'No',
    'Menu',
    'Ingredients Count',
    'Total Cost (THB)',
    'Total kcal',
    'Taste',
    'Aroma',
    'Color',
    'Texture',
    'Avg Score',
    'Notes',
  ];

  const escape = (val: string | number) => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = submissions.map((r) => [
    r.receiptId,
    r.submittedAt,
    r.studentName,
    r.studentClass,
    r.studentNo,
    r.menuName,
    r.ingredients.length,
    r.totalCost.toFixed(2),
    r.totalKcal,
    r.tastingNote.taste,
    r.tastingNote.aroma,
    r.tastingNote.color,
    r.tastingNote.texture,
    r.tastingNote.avgScore.toFixed(1),
    r.notes,
  ]);

  return [headers.map(escape).join(','), ...rows.map((row) => row.map(escape).join(','))].join('\n');
}

export const APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  let photoUrl = "";

  if (data.photoBase64 && data.driveFolderId) {
    const folder = DriveApp.getFolderById(data.driveFolderId);
    const blob = Utilities.newBlob(
      Utilities.base64Decode(data.photoBase64),
      data.photoMime || "image/jpeg",
      data.receiptId + "-" + (data.photoName || "dish.jpg")
    );
    const file = folder.createFile(blob);
    photoUrl = file.getUrl();
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    new Date(),
    data.receiptId,
    data.studentName,
    data.studentClass,
    data.studentNo,
    data.menuName,
    data.totalCost,
    data.totalKcal,
    data.tastingNote.avgScore,
    data.notes,
    photoUrl,
    JSON.stringify(data.ingredients)
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, photoUrl }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export const STORAGE_KEYS = {
  history: 'foodlab_submissions_v1',
  gasConfig: 'foodlab_gas_config_v1',
  draft: 'foodlab_draft_v1',
};
