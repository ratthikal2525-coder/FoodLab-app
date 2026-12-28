import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  Camera,
  ImagePlus,
  RefreshCw,
  User,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { DishPhoto } from '../types/lab';
import { SAMPLE_DISH_IMAGE_URL } from '../data/nutrition';

interface StudentMenuSectionProps {
  studentName: string;
  studentClass: string;
  studentNo: string;
  menuName: string;
  dishPhoto: DishPhoto | null;
  onStudentNameChange: (val: string) => void;
  onStudentClassChange: (val: string) => void;
  onStudentNoChange: (val: string) => void;
  onMenuNameChange: (val: string) => void;
  onPhotoChange: (photo: DishPhoto | null) => void;
  onPhotoError: (msg: string) => void;
}

export function StudentMenuSection({
  studentName,
  studentClass,
  studentNo,
  menuName,
  dishPhoto,
  onStudentNameChange,
  onStudentClassChange,
  onStudentNoChange,
  onMenuNameChange,
  onPhotoChange,
  onPhotoError,
}: StudentMenuSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      onPhotoError('กรุณาเลือกไฟล์รูปภาพ (JPG, PNG หรือ WebP)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onPhotoError('ไฟล์รูปภาพใหญ่เกิน 10 MB กรุณาเลือกรูปที่มีขนาดเล็กลง');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result || '');
      const base64 = dataUrl.split(',')[1] || '';
      setImgFailed(false);
      onPhotoChange({
        url: dataUrl,
        name: file.name,
        mime: file.type,
        base64,
        isSample: false,
      });
    };
    reader.onerror = () => {
      onPhotoError('ไม่สามารถอ่านไฟล์รูปภาพได้ กรุณาลองใหม่อีกครั้ง');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleUseSamplePhoto = () => {
    setImgFailed(false);
    onPhotoChange({
      url: SAMPLE_DISH_IMAGE_URL,
      name: 'pesto-chicken-quinoa.jpg',
      mime: 'image/jpeg',
      base64: '',
      isSample: true,
    });
  };

  return (
    <section aria-labelledby="section-student-heading">
      <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="section-student-heading"
              className="font-headline text-lg sm:text-[19px] font-bold leading-snug text-light-on-surface"
            >
              1. ข้อมูลนักเรียน &amp; เมนู
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
              กรอกชื่อผู้ทำแล็บและอัปโหลดรูปจานอาหาร
            </p>
          </div>
          <span
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-pastel-lavender text-light-on-primary-container shrink-0"
            aria-hidden="true"
          >
            <UtensilsCrossed className="w-[18px] h-[18px]" strokeWidth={2} />
          </span>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {/* Student Name */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
              ชื่อ-นามสกุล นักเรียน
            </span>
            <div className="relative flex items-center">
              <User
                className="w-4 h-4 text-light-primary absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={studentName}
                onChange={(e) => onStudentNameChange(e.target.value)}
                placeholder="เช่น น.ส. พิมพ์ชนก ใจดี"
                className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low pl-10 pr-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest transition-colors duration-150"
              />
            </div>
          </label>

          {/* Class & Student No */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
                ชั้น / ห้อง
              </span>
              <input
                type="text"
                value={studentClass}
                onChange={(e) => onStudentClassChange(e.target.value)}
                placeholder="เช่น ม.5/2"
                className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest transition-colors duration-150"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
                เลขที่ / รหัส
              </span>
              <input
                type="text"
                value={studentNo}
                onChange={(e) => onStudentNoChange(e.target.value)}
                placeholder="เช่น 14"
                className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-sm font-mono tabular-nums text-light-on-surface placeholder:text-light-on-surface-variant/70 placeholder:font-body focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest transition-colors duration-150"
              />
            </label>
          </div>

          {/* Menu Name */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
              ชื่อเมนูอาหาร
            </span>
            <input
              type="text"
              value={menuName}
              onChange={(e) => onMenuNameChange(e.target.value)}
              placeholder="เช่น ข้าวผัดควินัวอกไก่คลีน"
              className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest transition-colors duration-150"
            />
          </label>

          {/* Dish Photo Upload + Preview */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
                รูปภาพจานอาหาร (พรีวิวได้)
              </span>
              {!dishPhoto && (
                <button
                  type="button"
                  onClick={handleUseSamplePhoto}
                  className="text-xs font-medium text-light-primary hover:underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  ใช้ภาพตัวอย่างเมนู
                </button>
              )}
            </div>

            <input
              ref={inputRef}
              id="dishPhotoInput"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {!dishPhoto ? (
              <label
                htmlFor="dishPhotoInput"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center gap-2 transition-colors duration-150 ${
                  isDragging
                    ? 'bg-pastel-lavender border-light-primary'
                    : 'bg-light-surface-container-low border-pastel-lavender-deep hover:bg-pastel-lavender/70'
                }`}
              >
                <span className="w-12 h-12 rounded-full bg-pastel-pink text-light-on-secondary-container flex items-center justify-center">
                  <Camera className="w-5 h-5" strokeWidth={2} />
                </span>
                <span className="text-sm font-semibold text-light-on-primary-container">
                  แตะหรือวางรูปจานอาหารที่นี่
                </span>
                <span className="text-xs text-light-on-surface-variant">
                  รองรับ JPG, PNG, WebP (แสดงพรีวิวทันที)
                </span>
              </label>
            ) : (
              <div className="rounded-xl overflow-hidden border border-pastel-lavender-deep bg-light-surface-container-low">
                {imgFailed ? (
                  <div className="w-full h-52 bg-gradient-to-br from-pastel-lavender via-light-surface-container-low to-pastel-pink flex flex-col items-center justify-center gap-2 px-4 text-center">
                    <ImagePlus className="w-8 h-8 text-light-primary/70" />
                    <span className="text-sm font-medium text-light-on-primary-container">
                      {menuName || 'รูปภาพจานอาหาร'}
                    </span>
                    <span className="text-xs text-light-on-surface-variant">
                      ไม่สามารถแสดงภาพได้ กรุณาอัปโหลดรูปใหม่
                    </span>
                  </div>
                ) : (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
                    <img
                      src={dishPhoto.url}
                      alt={menuName || 'พรีวิวจานอาหาร'}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="px-3.5 py-2.5 bg-light-surface-container-lowest flex items-center justify-between gap-2 border-t border-light-outline-variant">
                  <span className="text-xs text-light-on-surface-variant truncate min-w-0">
                    {dishPhoto.name}
                    {dishPhoto.isSample ? ' · ภาพตัวอย่าง' : ''}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-pastel-lavender text-light-on-primary-container text-xs font-semibold hover:bg-pastel-lavender-deep transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      เปลี่ยนรูป
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setImgFailed(false);
                        onPhotoChange(null);
                      }}
                      aria-label="ลบรูปภาพ"
                      className="w-9 h-9 rounded-lg bg-light-error-container text-light-on-error-container inline-flex items-center justify-center hover:opacity-90 transition-opacity duration-150 shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
