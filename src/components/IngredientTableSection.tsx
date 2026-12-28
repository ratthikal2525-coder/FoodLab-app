import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { IngredientItem, IngredientUnit } from '../types/lab';
import {
  INGREDIENT_SUGGESTIONS,
  INGREDIENT_UNITS,
  estimateIngredientKcal,
} from '../data/nutrition';

interface IngredientTableSectionProps {
  ingredients: IngredientItem[];
  onChange: (next: IngredientItem[]) => void;
}

export function IngredientTableSection({
  ingredients,
  onChange,
}: IngredientTableSectionProps) {
  const totalCost = ingredients.reduce(
    (sum, item) => sum + (Number.isFinite(item.cost) ? item.cost : 0),
    0
  );
  const totalKcal = ingredients.reduce(
    (sum, item) => sum + (Number.isFinite(item.kcal) ? item.kcal : 0),
    0
  );
  const costPer100Kcal = totalKcal > 0 ? (totalCost / totalKcal) * 100 : 0;

  const updateRow = (
    id: number,
    field: keyof IngredientItem,
    value: string | number
  ) => {
    const next = ingredients.map((row) => {
      if (row.id !== id) return row;
      const updated: IngredientItem = { ...row };

      if (field === 'name') {
        updated.name = String(value);
        updated.manualKcal = false;
      } else if (field === 'unit') {
        updated.unit = value as IngredientUnit;
      } else if (field === 'amount') {
        updated.amount = value === '' ? 0 : Math.max(0, Number(value) || 0);
      } else if (field === 'cost') {
        updated.cost = value === '' ? 0 : Math.max(0, Number(value) || 0);
      } else if (field === 'kcal') {
        updated.kcal = value === '' ? 0 : Math.max(0, Number(value) || 0);
        updated.manualKcal = true;
      }

      if (
        (field === 'name' || field === 'amount' || field === 'unit') &&
        !updated.manualKcal
      ) {
        const auto = estimateIngredientKcal(
          updated.name,
          updated.amount,
          updated.unit
        );
        if (auto !== null) {
          updated.kcal = auto;
        }
      }

      return updated;
    });
    onChange(next);
  };

  const resetAutoKcal = (id: number) => {
    const next = ingredients.map((row) => {
      if (row.id !== id) return row;
      const auto = estimateIngredientKcal(row.name, row.amount, row.unit);
      return {
        ...row,
        kcal: auto ?? row.kcal,
        manualKcal: false,
      };
    });
    onChange(next);
  };

  const handleAddRow = () => {
    const nextId = ingredients.length
      ? Math.max(...ingredients.map((i) => i.id)) + 1
      : 1;
    onChange([
      ...ingredients,
      {
        id: nextId,
        name: '',
        amount: 0,
        unit: 'กรัม',
        cost: 0,
        kcal: 0,
        manualKcal: false,
      },
    ]);
  };

  const handleDeleteRow = (id: number) => {
    onChange(ingredients.filter((r) => r.id !== id));
  };

  return (
    <section aria-labelledby="section-ingredients-heading">
      <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="section-ingredients-heading"
              className="font-headline text-lg sm:text-[19px] font-bold leading-snug text-light-on-surface"
            >
              2. ตารางคำนวณวัตถุดิบ
            </h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
              เพิ่ม/ลบแถวได้ คำนวณแคลอรี ต้นทุน และยอดรวมอัตโนมัติ
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddRow}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-full bg-pastel-pink text-light-on-secondary-container border border-pastel-pink-deep text-xs sm:text-[13px] font-semibold hover:bg-pastel-pink-deep active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            เพิ่มแถว
          </button>
        </header>

        <datalist id="ingredientSuggestions">
          {INGREDIENT_SUGGESTIONS.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>

        {/* Responsive Ingredient Table */}
        <div className="w-full overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest">
          <table className="w-full text-left border-collapse min-w-[340px]">
            <thead className="bg-pastel-lavender text-light-on-primary-container">
              <tr>
                <th
                  scope="col"
                  className="px-3 py-2.5 text-xs font-semibold whitespace-nowrap"
                >
                  วัตถุดิบ &amp; ปริมาณ
                </th>
                <th
                  scope="col"
                  className="px-2 py-2.5 text-xs font-semibold text-right whitespace-nowrap w-24"
                >
                  ต้นทุน (฿)
                </th>
                <th
                  scope="col"
                  className="px-2 py-2.5 text-xs font-semibold text-right whitespace-nowrap w-24"
                >
                  kcal
                </th>
                <th
                  scope="col"
                  className="px-2 py-2.5 text-center w-12"
                >
                  <span className="sr-only">ลบ</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/70">
              {ingredients.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-sm text-light-on-surface-variant"
                  >
                    ยังไม่มีรายการวัตถุดิบ กดปุ่ม “เพิ่มแถว” เพื่อเริ่มคำนวณ
                  </td>
                </tr>
              ) : (
                ingredients.map((item) => {
                  const hasAutoMatch =
                    estimateIngredientKcal(item.name, item.amount, item.unit) !==
                    null;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-light-surface-container-low/60 transition-colors duration-150"
                    >
                      <td className="px-3 py-3 align-top">
                        <div className="flex flex-col gap-2">
                          <input
                            type="text"
                            list="ingredientSuggestions"
                            value={item.name}
                            onChange={(e) =>
                              updateRow(item.id, 'name', e.target.value)
                            }
                            placeholder="ชื่อวัตถุดิบ (เช่น อกไก่, ข้าวสวย)"
                            aria-label="ชื่อวัตถุดิบ"
                            className="w-full min-h-[38px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              step="any"
                              value={item.amount === 0 ? '' : item.amount}
                              onChange={(e) =>
                                updateRow(item.id, 'amount', e.target.value)
                              }
                              placeholder="0"
                              aria-label="ปริมาณ"
                              className="w-20 min-h-[36px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1 font-mono text-xs sm:text-sm text-right tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep"
                            />
                            <select
                              value={item.unit}
                              onChange={(e) =>
                                updateRow(item.id, 'unit', e.target.value)
                              }
                              aria-label="หน่วย"
                              className="min-h-[36px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1 text-xs sm:text-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep cursor-pointer"
                            >
                              {INGREDIENT_UNITS.map((u) => (
                                <option key={u} value={u}>
                                  {u}
                                </option>
                              ))}
                            </select>
                            {item.manualKcal && hasAutoMatch && (
                              <button
                                type="button"
                                onClick={() => resetAutoKcal(item.id)}
                                title="คำนวณ kcal อัตโนมัติอีกครั้ง"
                                className="inline-flex items-center gap-1 text-[11px] text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                                คำนวณใหม่
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-3 align-top text-right">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={item.cost === 0 ? '' : item.cost}
                          onChange={(e) =>
                            updateRow(item.id, 'cost', e.target.value)
                          }
                          placeholder="0"
                          aria-label="ต้นทุนบาท"
                          className="w-20 min-h-[38px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1.5 font-mono text-sm text-right tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep"
                        />
                      </td>
                      <td className="px-2 py-3 align-top text-right">
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={item.kcal === 0 ? '' : item.kcal}
                          onChange={(e) =>
                            updateRow(item.id, 'kcal', e.target.value)
                          }
                          placeholder="0"
                          aria-label="แคลอรี"
                          className="w-20 min-h-[38px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1.5 font-mono text-sm text-right tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-pastel-lavender-deep"
                        />
                      </td>
                      <td className="px-2 py-3 align-top text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(item.id)}
                          aria-label={`ลบ ${item.name || 'วัตถุดิบ'}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-error-container text-light-on-error-container hover:opacity-85 active:scale-95 transition-all duration-150 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Automatic Totals Summary Strip */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 bg-pastel-lavender rounded-lg p-4 border border-pastel-lavender-deep">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-light-on-primary-container/80">
              รายการ
            </span>
            <span className="font-mono text-sm sm:text-base font-semibold text-light-on-primary-container tabular-nums mt-0.5">
              {ingredients.length} รายการ
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-light-on-primary-container/80">
              ต้นทุนรวม
            </span>
            <span className="font-mono text-sm sm:text-base font-semibold text-light-primary tabular-nums mt-0.5">
              ฿ {totalCost.toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-light-on-primary-container/80">
              พลังงานรวม
            </span>
            <span className="font-mono text-sm sm:text-base font-semibold text-light-secondary tabular-nums mt-0.5">
              {Math.round(totalKcal)} kcal
            </span>
          </div>
        </div>

        {/* Quiet nutrition efficiency & ingredient proportion hint */}
        {ingredients.length > 0 && totalKcal > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-light-on-surface-variant">
              <span>
                สัดส่วนพลังงานแยกตามวัตถุดิบ
              </span>
              <span className="font-mono tabular-nums">
                ต้นทุนเฉลี่ย ฿{costPer100Kcal.toFixed(1)} / 100 kcal
              </span>
            </div>
            <div className="h-2 w-full rounded-full overflow-hidden flex bg-light-surface-container">
              {ingredients.map((ing, idx) => {
                const pct = totalKcal > 0 ? (ing.kcal / totalKcal) * 100 : 0;
                if (pct <= 0) return null;
                const colors = [
                  'bg-light-primary',
                  'bg-light-secondary',
                  'bg-[#9C4DCC]',
                  'bg-[#D9468F]',
                  'bg-[#C084FC]',
                ];
                return (
                  <div
                    key={ing.id}
                    style={{ width: `${pct}%` }}
                    title={`${ing.name || 'วัตถุดิบ'}: ${Math.round(ing.kcal)} kcal (${pct.toFixed(0)}%)`}
                    className={`${colors[idx % colors.length]} h-full transition-opacity`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
