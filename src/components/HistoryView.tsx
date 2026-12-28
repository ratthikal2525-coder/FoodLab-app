import { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  FileText,
  Search,
  Trash2,
} from 'lucide-react';
import type { LabSubmission } from '../types/lab';
import { exportSubmissionsToCsv } from '../data/nutrition';

interface HistoryViewProps {
  history: LabSubmission[];
  onLoadSubmission: (submission: LabSubmission) => void;
  onDeleteSubmission: (receiptId: string) => void;
  onStartNew: () => void;
}

export function HistoryView({
  history,
  onLoadSubmission,
  onDeleteSubmission,
  onStartNew,
}: HistoryViewProps) {
  const [query, setQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = history.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.menuName.toLowerCase().includes(normalizedQuery) ||
      item.studentName.toLowerCase().includes(normalizedQuery) ||
      item.receiptId.toLowerCase().includes(normalizedQuery) ||
      item.studentClass.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleExportCsv = () => {
    if (!history.length) return;
    const csv = '\uFEFF' + exportSubmissionsToCsv(history);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `food-lab-reports-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="flex flex-col gap-5">
      <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              ประวัติใบเสร็จส่งงาน
            </h2>
            <p className="text-sm text-light-on-surface-variant mt-0.5">
              บันทึกไว้ในเครื่องทั้งหมด{' '}
              <span className="font-mono tabular-nums font-semibold text-light-primary">
                {history.length}
              </span>{' '}
              รายการ
            </p>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-pastel-lavender text-light-on-primary-container border border-pastel-lavender-deep text-xs sm:text-[13px] font-semibold hover:bg-pastel-lavender-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                ดาวน์โหลด CSV
              </button>
            )}
            <button
              type="button"
              onClick={onStartNew}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-light-primary text-light-on-primary text-xs sm:text-[13px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              กลับไปสร้างรายงาน
            </button>
          </div>
        </header>

        {history.length > 0 && (
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อเมนู ชื่อนักเรียน ห้อง หรือเลขที่ใบเสร็จ..."
              className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low pl-10 pr-4 py-2 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest"
            />
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className="bg-light-surface-container-lowest rounded-xl border border-dashed border-pastel-lavender-deep p-12 text-center flex flex-col items-center gap-3">
          <span className="w-14 h-14 rounded-full bg-pastel-lavender text-light-primary flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </span>
          <h3 className="font-headline text-lg font-bold text-light-on-surface">
            ยังไม่มีประวัติใบเสร็จส่งงาน
          </h3>
          <p className="text-sm text-light-on-surface-variant max-w-md">
            กรอกข้อมูลการทดลองและกด “บันทึกและสร้างใบเสร็จส่งงาน” เพื่อเก็บประวัติไว้ดูย้อนหลังหรือส่งออกเป็น CSV
          </p>
          <button
            type="button"
            onClick={onStartNew}
            className="mt-2 min-h-[44px] px-6 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            เริ่มเขียนรายงานแล็บ
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-10 text-center text-sm text-light-on-surface-variant">
          ไม่พบรายการที่ตรงกับคำค้นหา “{query}”
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.receiptId}
              className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 shadow-sm flex flex-col gap-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-headline text-base font-bold text-light-on-surface truncate">
                    {item.menuName}
                  </h3>
                  <p className="text-xs text-light-on-surface-variant mt-0.5">
                    {item.studentName} · {item.studentClass} เลขที่ {item.studentNo}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-light-on-secondary-container bg-pastel-pink px-2.5 py-1 rounded-full tabular-nums shrink-0">
                  {item.tastingNote.avgScore.toFixed(1)} / 5
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-3 text-xs">
                <div>
                  <span className="text-light-on-surface-variant block">วัตถุดิบ</span>
                  <span className="font-mono font-semibold tabular-nums text-light-on-surface">
                    {item.ingredients.length} รายการ
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-light-on-surface-variant block">ต้นทุน</span>
                  <span className="font-mono font-semibold tabular-nums text-light-primary">
                    ฿ {item.totalCost.toFixed(2)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-light-on-surface-variant block">พลังงาน</span>
                  <span className="font-mono font-semibold tabular-nums text-light-secondary">
                    {item.totalKcal} kcal
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
                <span className="font-mono tabular-nums truncate">
                  #{item.receiptId} · {item.submittedAt}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={() => onLoadSubmission(item)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-pastel-lavender text-light-on-primary-container text-xs font-semibold hover:bg-pastel-lavender-deep transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  เปิดดู / แก้ไข
                </button>

                {confirmDeleteId === item.receiptId ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteSubmission(item.receiptId);
                        setConfirmDeleteId(null);
                      }}
                      className="min-h-[36px] px-3 rounded-full bg-light-error text-light-on-error text-xs font-semibold cursor-pointer"
                    >
                      ยืนยันลบ
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-[36px] px-3 rounded-full bg-light-surface-container text-light-on-surface-variant text-xs font-medium cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.receiptId)}
                    aria-label={`ลบใบเสร็จ ${item.receiptId}`}
                    className="w-9 h-9 rounded-full bg-light-error-container text-light-on-error-container inline-flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
