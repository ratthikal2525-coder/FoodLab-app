import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  CloudUpload,
  Copy,
  Printer,
  Settings2,
} from 'lucide-react';
import type { GasConfig, LabSubmission } from '../types/lab';
import { formatReceiptSummary } from '../data/nutrition';

interface ReceiptCardProps {
  submission: LabSubmission;
  gasConfig: GasConfig;
  onOpenGasSettings: () => void;
}

export function ReceiptCard({
  submission,
  gasConfig,
  onOpenGasSettings,
}: ReceiptCardProps) {
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [statusTone, setStatusTone] = useState<'info' | 'success' | 'error'>('info');
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [showIngredients, setShowIngredients] = useState(false);

  const handleCopy = async () => {
    const summaryText = formatReceiptSummary(submission);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setStatusTone('success');
      setStatusMsg('คัดลอกสรุปใบเสร็จส่งงานเรียบร้อยแล้ว');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusTone('info');
      setStatusMsg('ไม่สามารถเข้าถึงคลิปบอร์ดได้ กรุณาเลือกข้อความเพื่อคัดลอก');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendToSheets = async () => {
    const url = gasConfig.webAppUrl.trim();
    if (!url || url.includes('YOUR_DEPLOYMENT_ID')) {
      setStatusTone('info');
      setStatusMsg(
        'ยังไม่ได้ตั้งค่า Google Apps Script Web App URL กด “ตั้งค่าการส่ง” เพื่อวาง URL และส่งเข้า Sheets & Drive'
      );
      return;
    }

    setSending(true);
    setStatusTone('info');
    setStatusMsg('กำลังส่งข้อมูลเข้า Google Sheets และอัปโหลดรูปเข้า Drive...');

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submission,
          driveFolderId: gasConfig.driveFolderId.trim(),
        }),
      });
      setStatusTone('success');
      setStatusMsg('ส่งข้อมูลไปยัง Google Apps Script เรียบร้อยแล้ว');
    } catch {
      setStatusTone('error');
      setStatusMsg('ไม่สามารถเชื่อมต่อ Google Apps Script ได้ กรุณาตรวจสอบ URL และสิทธิ์การเข้าถึง');
    } finally {
      setSending(false);
    }
  };

  const statusClasses =
    statusTone === 'success'
      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
      : statusTone === 'error'
        ? 'bg-light-error-container text-light-on-error-container border border-light-error/20'
        : 'bg-pastel-lavender text-light-on-primary-container border border-pastel-lavender-deep';

  return (
    <section aria-labelledby="receipt-heading">
      <article className="print-receipt bg-light-surface-container-lowest rounded-xl border-2 border-pastel-lavender-deep p-5 sm:p-6 shadow-md flex flex-col gap-4">
        <header className="flex items-start justify-between border-b border-dashed border-light-outline-variant pb-4 gap-3">
          <div className="min-w-0">
            <h3
              id="receipt-heading"
              className="font-headline text-lg font-bold text-light-on-primary-container"
            >
              ใบเสร็จส่งงาน Food Lab
            </h3>
            <p className="font-mono text-xs text-light-on-surface-variant tabular-nums mt-0.5 break-all">
              #{submission.receiptId} · {submission.submittedAt}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-pastel-pink text-light-on-secondary-container text-xs font-semibold shrink-0 whitespace-nowrap">
            บันทึกสำเร็จ
          </span>
        </header>

        {/* Photo thumbnail if present */}
        {submission.photoUrl && (
          <div className="rounded-lg overflow-hidden border border-pastel-lavender-deep aspect-[16/9] max-h-44 w-full bg-light-surface-container">
            <img
              src={submission.photoUrl}
              alt={submission.menuName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-col gap-2.5 text-sm text-light-on-surface">
          <div className="flex justify-between gap-3">
            <span className="text-light-on-surface-variant shrink-0">นักเรียน</span>
            <span className="font-medium text-right">
              {submission.studentName} ({submission.studentClass} เลขที่{' '}
              {submission.studentNo})
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-light-on-surface-variant shrink-0">เมนูทดลอง</span>
            <span className="font-semibold text-light-on-primary-container text-right">
              {submission.menuName}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-light-surface-container-low rounded-lg p-3.5 border border-light-outline-variant/80 my-1">
            <div>
              <span className="text-xs text-light-on-surface-variant block">
                ต้นทุนรวม ({submission.ingredients.length} รายการ)
              </span>
              <span className="font-mono text-base font-semibold text-light-primary tabular-nums">
                ฿ {submission.totalCost.toFixed(2)}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-light-on-surface-variant block">
                พลังงานรวม
              </span>
              <span className="font-mono text-base font-semibold text-light-secondary tabular-nums">
                {submission.totalKcal} kcal
              </span>
            </div>
          </div>

          {/* Expandable Ingredient Detail */}
          <div className="rounded-lg border border-light-outline-variant/70 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowIngredients((v) => !v)}
              className="w-full px-3.5 py-2.5 bg-light-surface-container-low/60 flex items-center justify-between text-xs font-semibold text-light-on-surface-variant hover:text-light-on-primary-container transition-colors cursor-pointer"
            >
              <span>รายละเอียดวัตถุดิบ ({submission.ingredients.length} รายการ)</span>
              {showIngredients ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {showIngredients && (
              <ul className="divide-y divide-light-outline-variant/50 px-3.5 py-1 text-xs">
                {submission.ingredients.map((ing) => (
                  <li
                    key={ing.id}
                    className="py-2 flex items-center justify-between gap-2"
                  >
                    <span className="text-light-on-surface">
                      {ing.name || 'ไม่ระบุชื่อ'}{' '}
                      <span className="text-light-on-surface-variant">
                        ({ing.amount} {ing.unit})
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface-variant shrink-0">
                      ฿{Number(ing.cost).toFixed(2)} · {Math.round(Number(ing.kcal))} kcal
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 pt-1">
            <span className="text-light-on-surface-variant shrink-0">
              Tasting Note (เฉลี่ย)
            </span>
            <span className="font-mono text-xs sm:text-[13px] font-semibold text-light-on-surface tabular-nums">
              {submission.tastingNote.avgScore.toFixed(1)} / 5{' '}
              <span className="font-body font-normal text-light-on-surface-variant">
                (รส {submission.tastingNote.taste} · กลิ่น{' '}
                {submission.tastingNote.aroma} · สี{' '}
                {submission.tastingNote.color} · เนื้อ{' '}
                {submission.tastingNote.texture})
              </span>
            </span>
          </div>

          <div className="bg-pastel-pink rounded-lg p-3.5 text-xs sm:text-sm text-light-on-secondary-container leading-relaxed">
            <span className="font-semibold block mb-0.5 text-xs">
              ข้อผิดพลาด &amp; วิธีแก้ไข
            </span>
            <span>{submission.notes}</span>
          </div>
        </div>

        <footer className="no-print flex flex-col gap-2.5 pt-3 border-t border-dashed border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-pastel-lavender text-light-on-primary-container text-xs sm:text-[13px] font-semibold hover:bg-pastel-lavender-deep transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              {copied ? 'คัดลอกแล้ว' : 'คัดลอกสรุป'}
            </button>
            <button
              type="button"
              onClick={handleSendToSheets}
              disabled={sending}
              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-light-secondary text-light-on-secondary text-xs sm:text-[13px] font-semibold hover:opacity-95 disabled:opacity-60 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
            >
              <CloudUpload className="w-4 h-4" aria-hidden="true" />
              {sending ? 'กำลังส่ง...' : 'ส่งเข้า Sheets'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 py-1.5 px-2 text-light-on-surface-variant hover:text-light-on-primary-container font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              พิมพ์ / บันทึก PDF
            </button>
            <button
              type="button"
              onClick={onOpenGasSettings}
              className="inline-flex items-center gap-1.5 py-1.5 px-2 text-light-primary hover:underline font-medium cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
              ตั้งค่าการส่ง Sheets
            </button>
          </div>
        </footer>

        {statusMsg && (
          <p className={`no-print text-xs text-center rounded-lg px-3.5 py-2.5 ${statusClasses}`}>
            {statusMsg}
          </p>
        )}
      </article>
    </section>
  );
}
