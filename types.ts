
export interface EducationOffice {
  code: string;
  name: string;
}

export interface School {
  ATPT_OFCDC_SC_CODE: string;
  ATPT_OFCDC_SC_NM: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  LCTN_SC_NM: string;
  SCHUL_KND_SC_NM: string;
}

export interface MealInfo {
  MMEAL_SC_CODE: string; // 1: Breakfast, 2: Lunch, 3: Dinner
  MMEAL_SC_NM: string;
  MLSV_YMD: string;
  DDISH_NM: string;
  ORPLC_INFO: string;
  CAL_INFO: string;
  NTR_INFO: string;
}

export interface MealResponse {
  mealServiceDietInfo?: [
    { head: any[] },
    { row: MealInfo[] }
  ];
}

export interface SchoolResponse {
  schoolInfo?: [
    { head: any[] },
    { row: School[] }
  ];
}
