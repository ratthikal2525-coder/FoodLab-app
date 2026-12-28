import type { TastingNote } from '../types/lab';

interface TastingNoteSectionProps {
  tastingNote: TastingNote;
  notes: string;
  onScoreChange: (key: 'taste' | 'aroma' | 'color' | 'texture', val: number) => void;
  onNotesChange: (val: string) => void;
}

const SLIDERS: Array<{
  key: 'taste' | 'aroma' | 'color' | 'texture';
  label: string;
}> = [
  { key: 'taste', label: 'รสชาติ (Taste)' },
  { key: 'aroma', label: 'กลิ่น (Aroma)' },
  { key: 'color', label: 'สีสัน (Color)' },
  { key: 'texture', label: 'เนื้อสัมผัส (Texture)' },
];

export function TastingNoteSection({
  tastingNote,
  notes,
  onScoreChange,
  onNotesChange,
}: TastingNoteSectionProps) {
  // Compact 4-axis sensory diamond SVG coordinates
  const size = 148;
  const center = size / 2;
  const maxR = 48;

  const getPoint = (angleDeg: number, score: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const r = (score / 5) * maxR;
    return [center + Math.cos(rad) * r, center + Math.sin(rad) * r] as const;
  };

  const pTaste = getPoint(0, tastingNote.taste);
  const pAroma = getPoint(90, tastingNote.aroma);
  const pColor = getPoint(180, tastingNote.color);
  const pTexture = getPoint(270, tastingNote.texture);
  const polyPoints = [pTaste, pAroma, pColor, pTexture]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  const gridLevels = [1, 2, 3, 4, 5];

  return (
    <section aria-labelledby="section-tasting-heading">
      <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="section-tasting-heading"
              className="font-headline text-lg sm:text-[19px] font-bold leading-snug text-light-on-surface"
            >
              3. Tasting Note
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5 text-balance">
              ประเมินคะแนนตัวเอง 1–5 และบันทึกผลการทดลอง
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-pastel-pink text-light-on-secondary-container border border-pastel-pink-deep font-mono text-sm font-semibold tabular-nums whitespace-nowrap shrink-0">
            {tastingNote.avgScore.toFixed(1)} / 5
          </span>
        </header>

        {/* Compact Sensory Balance Radar Chart */}
        <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/80 px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="text-xs font-semibold text-light-on-primary-container">
              ภาพรวมประสาทสัมผัส
            </span>
            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              รสชาติ {tastingNote.taste} · กลิ่น {tastingNote.aroma}
              <br />
              สีสัน {tastingNote.color} · เนื้อสัมผัส {tastingNote.texture}
            </p>
          </div>

          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`กราฟคะแนน รสชาติ ${tastingNote.taste}, กลิ่น ${tastingNote.aroma}, สีสัน ${tastingNote.color}, เนื้อสัมผัส ${tastingNote.texture}`}
            className="shrink-0"
          >
            {gridLevels.map((lvl) => {
              const pts = [0, 90, 180, 270]
                .map((deg) => {
                  const [x, y] = getPoint(deg, lvl);
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={lvl}
                  points={pts}
                  fill="none"
                  stroke={lvl === 5 ? '#CFC2D7' : '#E9D5FF'}
                  strokeWidth={lvl === 5 ? 1.2 : 0.8}
                />
              );
            })}
            <line
              x1={center}
              y1={center - maxR}
              x2={center}
              y2={center + maxR}
              stroke="#E9D5FF"
              strokeWidth="1"
            />
            <line
              x1={center - maxR}
              y1={center}
              x2={center + maxR}
              y2={center}
              stroke="#E9D5FF"
              strokeWidth="1"
            />
            <polygon
              points={polyPoints}
              fill="rgba(120, 0, 206, 0.18)"
              stroke="#7800CE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {[pTaste, pAroma, pColor, pTexture].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3.5"
                fill="#B4136D"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))}
            <text
              x={center}
              y={14}
              textAnchor="middle"
              className="fill-light-on-surface-variant text-[11px] font-medium"
            >
              รสชาติ
            </text>
            <text
              x={size - 14}
              y={center + 4}
              textAnchor="middle"
              className="fill-light-on-surface-variant text-[11px] font-medium"
            >
              กลิ่น
            </text>
            <text
              x={center}
              y={size - 6}
              textAnchor="middle"
              className="fill-light-on-surface-variant text-[11px] font-medium"
            >
              สีสัน
            </text>
            <text
              x={14}
              y={center + 4}
              textAnchor="middle"
              className="fill-light-on-surface-variant text-[11px] font-medium"
            >
              เนื้อ
            </text>
          </svg>
        </div>

        {/* 4 Sensory Sliders */}
        <div className="grid grid-cols-1 gap-3">
          {SLIDERS.map(({ key, label }) => {
            const val = tastingNote[key];
            const pct = ((val - 1) / 4) * 100;
            return (
              <label
                key={key}
                className="flex flex-col gap-2 bg-light-surface-container-low rounded-lg p-3.5 border border-light-outline-variant/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-light-on-surface">
                    {label}
                  </span>
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-pastel-pink text-light-on-secondary-container tabular-nums">
                    {val} / 5
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={val}
                  onChange={(e) => onScoreChange(key, Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #7800CE 0%, #7800CE ${pct}%, #E9D5FF ${pct}%, #E9D5FF 100%)`,
                  }}
                  className="sensory-slider w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-medium text-light-on-surface-variant">
                  <span>1 (ปรับปรุง)</span>
                  <span>3 (พอดี)</span>
                  <span>5 (ดีเยี่ยม)</span>
                </div>
              </label>
            );
          })}
        </div>

        {/* Mistakes & Fixes */}
        <label className="flex flex-col gap-1.5">
          <span className="text-xs sm:text-[13px] font-semibold text-light-on-surface">
            ข้อผิดพลาดที่พบ / วิธีแก้ไข
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="จดบันทึกสิ่งที่สังเกตเห็น เช่น ไฟแรงเกินไปช่วงแรก วิธีแก้คือลดไฟกลางและพักเนื้อไก่ 3 นาที..."
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-sm leading-relaxed text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep focus:bg-light-surface-container-lowest transition-colors duration-150 resize-y"
          />
        </label>
      </article>
    </section>
  );
}
