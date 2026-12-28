import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlaskConical,
  History,
  ReceiptText,
  RotateCcw,
  Settings2,
} from 'lucide-react';
import type {
  AppView,
  DishPhoto,
  GasConfig,
  IngredientItem,
  LabSubmission,
  TastingNote,
} from './types/lab';
import {
  INITIAL_INGREDIENTS,
  SAMPLE_DISH_IMAGE_URL,
  STORAGE_KEYS,
  generateReceiptId,
} from './data/nutrition';
import { StudentMenuSection } from './components/StudentMenuSection';
import { IngredientTableSection } from './components/IngredientTableSection';
import { TastingNoteSection } from './components/TastingNoteSection';
import { ReceiptCard } from './components/ReceiptCard';
import { HistoryView } from './components/HistoryView';
import { GasSettingsModal } from './components/GasSettingsModal';

const DEFAULT_STUDENT_NAME = 'น.ส. พิมพ์ชนก ใจดี';
const DEFAULT_STUDENT_CLASS = 'ม.5/2';
const DEFAULT_STUDENT_NO = '14';
const DEFAULT_MENU_NAME = 'อกไก่นุ่มซอสเพสโต้ & ควินัว';
const DEFAULT_NOTES =
  'อกไก่ด้านนอกสุกเร็วกว่าด้านในเล็กน้อย วิธีแก้ไขคือลดไฟเป็นไฟกลางและปิดฝาอบต่อ 2 นาที';

const DEFAULT_SAMPLE_PHOTO: DishPhoto = {
  url: SAMPLE_DISH_IMAGE_URL,
  name: 'pesto-chicken-quinoa.jpg',
  mime: 'image/jpeg',
  base64: '',
  isSample: true,
};

const DEFAULT_SCORES = {
  taste: 5,
  aroma: 4,
  color: 4,
  texture: 4,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('report');
  const [studentName, setStudentName] = useState(DEFAULT_STUDENT_NAME);
  const [studentClass, setStudentClass] = useState(DEFAULT_STUDENT_CLASS);
  const [studentNo, setStudentNo] = useState(DEFAULT_STUDENT_NO);
  const [menuName, setMenuName] = useState(DEFAULT_MENU_NAME);
  const [dishPhoto, setDishPhoto] = useState<DishPhoto | null>(DEFAULT_SAMPLE_PHOTO);
  const [ingredients, setIngredients] = useState<IngredientItem[]>(INITIAL_INGREDIENTS);
  const [scores, setScores] = useState(DEFAULT_SCORES);
  const [notes, setNotes] = useState(DEFAULT_NOTES);

  const [lastReceipt, setLastReceipt] = useState<LabSubmission | null>(null);
  const [history, setHistory] = useState<LabSubmission[]>(() =>
    readStorage<LabSubmission[]>(STORAGE_KEYS.history, [])
  );
  const [gasConfig, setGasConfig] = useState<GasConfig>(() =>
    readStorage<GasConfig>(STORAGE_KEYS.gasConfig, {
      webAppUrl: '',
      driveFolderId: '',
    })
  );

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      // Avoid storing huge base64 images inside history localStorage quota
      const compact = history.map((item) => ({
        ...item,
        photoBase64: '',
        photoUrl: item.photoUrl?.startsWith('data:') ? '' : item.photoUrl,
      }));
      window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.gasConfig, JSON.stringify(gasConfig));
    } catch {
      // Ignore storage errors
    }
  }, [gasConfig]);

  const tastingNote: TastingNote = useMemo(() => {
    const avg = (scores.taste + scores.aroma + scores.color + scores.texture) / 4;
    return {
      ...scores,
      avgScore: Number(avg.toFixed(1)),
    };
  }, [scores]);

  const handleScoreChange = (
    key: 'taste' | 'aroma' | 'color' | 'texture',
    val: number
  ) => {
    setScores((prev) => ({ ...prev, [key]: val }));
  };

  const handleGenerateReceipt = () => {
    const totalCost = ingredients.reduce(
      (sum, r) => sum + (Number.isFinite(r.cost) ? r.cost : 0),
      0
    );
    const totalKcal = ingredients.reduce(
      (sum, r) => sum + (Number.isFinite(r.kcal) ? r.kcal : 0),
      0
    );

    const submission: LabSubmission = {
      receiptId: generateReceiptId(),
      submittedAt: new Date().toLocaleString('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      studentName: studentName.trim() || 'ไม่ระบุชื่อ',
      studentClass: studentClass.trim() || '-',
      studentNo: studentNo.trim() || '-',
      menuName: menuName.trim() || 'ไม่ระบุชื่อเมนู',
      ingredients: ingredients.map((i) => ({ ...i })),
      totalCost: Number(totalCost.toFixed(2)),
      totalKcal: Math.round(totalKcal),
      tastingNote: { ...tastingNote },
      notes: notes.trim() || '-',
      photoName: dishPhoto?.name || '',
      photoMime: dishPhoto?.mime || '',
      photoUrl: dishPhoto?.url || '',
      photoBase64: dishPhoto?.base64 || '',
      driveFolderId: gasConfig.driveFolderId,
    };

    setLastReceipt(submission);
    setHistory((prev) => [submission, ...prev]);
    showToast(`สร้างใบเสร็จ #${submission.receiptId} และบันทึกในประวัติแล้ว`);

    window.setTimeout(() => {
      receiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleResetForm = () => {
    setStudentName('');
    setStudentClass('');
    setStudentNo('');
    setMenuName('');
    setDishPhoto(null);
    setIngredients([
      { id: 1, name: '', amount: 0, unit: 'กรัม', cost: 0, kcal: 0, manualKcal: false },
    ]);
    setScores({ taste: 3, aroma: 3, color: 3, texture: 3 });
    setNotes('');
    setLastReceipt(null);
    showToast('ล้างแบบฟอร์มเรียบร้อย พร้อมบันทึกเมนูใหม่');
  };

  const handleLoadFromHistory = (submission: LabSubmission) => {
    setStudentName(submission.studentName === 'ไม่ระบุชื่อ' ? '' : submission.studentName);
    setStudentClass(submission.studentClass === '-' ? '' : submission.studentClass);
    setStudentNo(submission.studentNo === '-' ? '' : submission.studentNo);
    setMenuName(submission.menuName === 'ไม่ระบุชื่อเมนู' ? '' : submission.menuName);
    setIngredients(
      submission.ingredients.length
        ? submission.ingredients.map((i) => ({ ...i }))
        : [{ id: 1, name: '', amount: 0, unit: 'กรัม', cost: 0, kcal: 0, manualKcal: false }]
    );
    setScores({
      taste: submission.tastingNote.taste,
      aroma: submission.tastingNote.aroma,
      color: submission.tastingNote.color,
      texture: submission.tastingNote.texture,
    });
    setNotes(submission.notes === '-' ? '' : submission.notes);
    setDishPhoto(
      submission.photoUrl
        ? {
            url: submission.photoUrl,
            name: submission.photoName || 'dish-photo.jpg',
            mime: submission.photoMime || 'image/jpeg',
            base64: '',
            isSample: submission.photoUrl === SAMPLE_DISH_IMAGE_URL,
          }
        : null
    );
    setLastReceipt(submission);
    setActiveView('report');
    showToast(`โหลดใบเสร็จ #${submission.receiptId} กลับมาแล้ว`);
  };

  const handleDeleteFromHistory = (receiptId: string) => {
    setHistory((prev) => prev.filter((item) => item.receiptId !== receiptId));
    if (lastReceipt?.receiptId === receiptId) {
      setLastReceipt(null);
    }
    showToast('ลบรายการออกจากประวัติแล้ว');
  };

  const isGasConfigured =
    Boolean(gasConfig.webAppUrl.trim()) &&
    !gasConfig.webAppUrl.includes('YOUR_DEPLOYMENT_ID');

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Top App Header — faithful pastel lavender rounded-bottom surface */}
      <header className="no-print bg-pastel-lavender border-b border-pastel-lavender-deep rounded-b-2xl sm:rounded-b-3xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveView('report')}
            className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-pastel-lavender-deep flex items-center justify-center text-light-primary shrink-0">
              <FlaskConical className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="font-headline text-xl sm:text-2xl font-bold leading-tight text-light-on-primary-container whitespace-nowrap truncate">
                Food Lab &amp; โภชนาการ
              </h1>
              <p className="text-xs sm:text-[13px] text-light-on-surface-variant truncate">
                บันทึกผลการทดลองและคำนวณโภชนาการ
              </p>
            </div>
          </button>

          {/* Desktop / Tablet single-line navigation */}
          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveView('report')}
              className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                activeView === 'report'
                  ? 'border-light-primary text-light-on-primary-container font-semibold'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-primary-container'
              }`}
            >
              รายงานแล็บ
            </button>
            <button
              type="button"
              onClick={() => setActiveView('history')}
              className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                activeView === 'history'
                  ? 'border-light-primary text-light-on-primary-container font-semibold'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-primary-container'
              }`}
            >
              ประวัติส่งงาน{history.length > 0 ? ` (${history.length})` : ''}
            </button>
          </nav>

          {/* Primary header action */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 sm:px-4 rounded-full bg-pastel-pink text-light-on-secondary-container border border-pastel-pink-deep text-xs sm:text-[13px] font-semibold hover:bg-pastel-pink-deep transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {isGasConfigured ? 'เชื่อมต่อแล้ว' : 'ตั้งค่า Sheets'}
            </span>
          </button>
        </div>

        {/* Mobile segmented view switch */}
        <div className="md:hidden px-4 pb-3.5">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-light-surface-container-lowest/80 border border-pastel-lavender-deep">
            <button
              type="button"
              onClick={() => setActiveView('report')}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'report'
                  ? 'bg-pastel-lavender text-light-on-primary-container'
                  : 'text-light-on-surface-variant'
              }`}
            >
              รายงานแล็บ
            </button>
            <button
              type="button"
              onClick={() => setActiveView('history')}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                activeView === 'history'
                  ? 'bg-pastel-lavender text-light-on-primary-container'
                  : 'text-light-on-surface-variant'
              }`}
            >
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              ประวัติ ({history.length})
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeView === 'history' ? (
          <HistoryView
            history={history}
            onLoadSubmission={handleLoadFromHistory}
            onDeleteSubmission={handleDeleteFromHistory}
            onStartNew={() => setActiveView('report')}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Left Column: Section 1 + Section 2 */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <StudentMenuSection
                studentName={studentName}
                studentClass={studentClass}
                studentNo={studentNo}
                menuName={menuName}
                dishPhoto={dishPhoto}
                onStudentNameChange={setStudentName}
                onStudentClassChange={setStudentClass}
                onStudentNoChange={setStudentNo}
                onMenuNameChange={setMenuName}
                onPhotoChange={setDishPhoto}
                onPhotoError={(msg) => showToast(msg)}
              />

              <IngredientTableSection
                ingredients={ingredients}
                onChange={setIngredients}
              />
            </div>

            {/* Right Column: Section 3 + Primary CTA + Generated Receipt */}
            <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-6">
              <TastingNoteSection
                tastingNote={tastingNote}
                notes={notes}
                onScoreChange={handleScoreChange}
                onNotesChange={setNotes}
              />

              {/* Action Controls */}
              <div className="no-print flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleGenerateReceipt}
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm sm:text-[15px] font-semibold shadow-md hover:opacity-95 active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  <ReceiptText className="w-[18px] h-[18px]" aria-hidden="true" />
                  บันทึกและสร้างใบเสร็จส่งงาน
                </button>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="self-center inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-light-on-surface-variant hover:text-light-on-primary-container transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  ล้างฟอร์มเพื่อเริ่มเมนูใหม่
                </button>
              </div>

              {/* Generated Assignment Receipt */}
              {lastReceipt && (
                <div ref={receiptRef}>
                  <ReceiptCard
                    submission={lastReceipt}
                    gasConfig={gasConfig}
                    onOpenGasSettings={() => setSettingsOpen(true)}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-pastel-lavender-deep/70 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <span>Food Lab &amp; โภชนาการ · บันทึกและคำนวณผลการทดลองอาหาร</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveView('history')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              ประวัติส่งงาน ({history.length})
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              ตั้งค่า Google Sheets
            </button>
          </div>
        </div>
      </footer>

      {/* Google Apps Script Settings Modal */}
      <GasSettingsModal
        open={settingsOpen}
        config={gasConfig}
        onSave={(next) => {
          setGasConfig(next);
          showToast('บันทึกการตั้งค่า Google Apps Script เรียบร้อยแล้ว');
        }}
        onClose={() => setSettingsOpen(false)}
      />

      {/* Non-blocking inline toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] sm:max-w-md px-5 py-3 rounded-full bg-light-on-primary-container text-white text-xs sm:text-sm font-medium shadow-lg text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
