
import { SchoolResponse, MealResponse } from './types';

const API_KEY = import.meta.env.VITE_NEIS_API_KEY || "";
const BASE_URL = "https://open.neis.go.kr/hub";

export const searchSchools = async (officeCode: string, schoolName: string): Promise<SchoolResponse> => {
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
  // Start and end of the month
  const fromYmd = `${yearMonth}01`;
  const toYmd = `${yearMonth}31`;
  
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${fromYmd}&MLSV_TO_YMD=${toYmd}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch meals');
  return response.json();
};
