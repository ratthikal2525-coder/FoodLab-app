export type IngredientUnit = 'กรัม' | 'ช้อนโต๊ะ' | 'ฟอง' | 'ช้อนชา' | 'มล.';

export interface IngredientItem {
  id: number;
  name: string;
  amount: number;
  unit: IngredientUnit;
  cost: number;
  kcal: number;
  manualKcal?: boolean;
}

export interface TastingNote {
  taste: number;
  aroma: number;
  color: number;
  texture: number;
  avgScore: number;
}

export interface DishPhoto {
  url: string;
  name: string;
  mime: string;
  base64: string;
  isSample?: boolean;
}

export interface LabSubmission {
  receiptId: string;
  submittedAt: string;
  studentName: string;
  studentClass: string;
  studentNo: string;
  menuName: string;
  ingredients: IngredientItem[];
  totalCost: number;
  totalKcal: number;
  tastingNote: TastingNote;
  notes: string;
  photoName: string;
  photoMime: string;
  photoUrl?: string;
  photoBase64?: string;
  driveFolderId: string;
}

export interface GasConfig {
  webAppUrl: string;
  driveFolderId: string;
}

export interface NutritionEntry {
  keys: string[];
  kcalPer100g: number;
  tbspGrams: number;
  tspGrams?: number;
  pieceGrams?: number;
  defaultCostPer100g?: number;
}

export type AppView = 'report' | 'history';
