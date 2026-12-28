import { useState, type FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import type { GasConfig } from '../types/lab';
import { APPS_SCRIPT_TEMPLATE } from '../data/nutrition';

interface GasSettingsModalProps {
  open: boolean;
  config: GasConfig;
  onSave: (next: GasConfig) => void;
  onClose: () => void;
}

export function GasSettingsModal({
  open,
  config,
  onSave,
  onClose,
}: GasSettingsModalProps) {
  const [webAppUrl, setWebAppUrl] = useState(config.webAppUrl);
  const [driveFolderId, setDriveFolderId] = useState(config.driveFolderId);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      webAppUrl: webAppUrl.trim(),
      driveFolderId: driveFolderId.trim(),
    });
    onClose();
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_TEMPLATE);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gas-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-6 shadow-xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="gas-modal-title"
              className="font-headline text-lg font-bold text-light-on-primary-container"
            >
              ตั้งค่าเชื่อมต่อ Google Sheets &amp; Drive
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
              เชื่อมต่อผ่าน Google Apps Script Web App เพื่อบันทึกใบเสร็จและอัปโหลดรูปจานอาหาร
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full bg-pastel-lavender text-light-on-primary-container inline-flex items-center justify-center hover:bg-pastel-lavender-deep shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
              Google Apps Script Web App URL
            </span>
            <input
              type="url"
              value={webAppUrl}
              onChange={(e) => setWebAppUrl(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-mono text-xs sm:text-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
              Google Drive Folder ID (ไม่บังคับ)
            </span>
            <input
              type="text"
              value={driveFolderId}
              onChange={(e) => setDriveFolderId(e.target.value)}
              placeholder="เช่น 1AbCdEfGhIjKlMnOpQrStUvWxYz"
              className="w-full min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-mono text-xs sm:text-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest"
            />
          </label>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-light-on-primary-container">
                ตัวอย่างโค้ด Google Apps Script (doPost)
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-pastel-lavender text-light-on-primary-container text-xs font-medium hover:bg-pastel-lavender-deep cursor-pointer"
              >
                {copiedCode ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedCode ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}
              </button>
            </div>
            <pre className="text-[11px] font-mono leading-relaxed text-light-on-surface overflow-x-auto max-h-44 p-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/60">
              {APPS_SCRIPT_TEMPLATE}
            </pre>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-5 rounded-full bg-light-surface-container text-light-on-surface-variant text-sm font-medium hover:bg-light-surface-container-high transition-colors cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="min-h-[42px] px-6 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              บันทึกการตั้งค่า
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
