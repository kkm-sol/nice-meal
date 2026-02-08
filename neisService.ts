
import { SchoolResponse, MealResponse } from './types';

const API_KEY = import.meta.env.VITE_NEIS_API_KEY || "";
const BASE_URL = "https://open.neis.go.kr/hub";

function ensureApiKey() {
  if (!API_KEY) {
    throw new Error('NEIS API key not set. Please set VITE_NEIS_API_KEY in your environment (e.g. Netlify Site settings → Build & deploy → Environment variables).');
  }
}

export const searchSchools = async (officeCode: string, schoolName: string): Promise<SchoolResponse> => {
  ensureApiKey();
  const url = `${BASE_URL}/schoolInfo?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch schools');
  return response.json();
};

export const getMeals = async (
  officeCode: string, 
  schoolCode: string, 
  yearMonth: string
): Promise<MealResponse> => {
  ensureApiKey();
  // Start and end of the month
  const fromYmd = `${yearMonth}01`;
  const toYmd = `${yearMonth}31`;
  
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${fromYmd}&MLSV_TO_YMD=${toYmd}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch meals');
  return response.json();
};
