
import React, { useState, useEffect, useMemo } from 'react';
import { EDUCATION_OFFICES, YEARS, MONTHS } from './constants';
import { searchSchools, getMeals } from './neisService';
import { School, MealInfo } from './types';

const App: React.FC = () => {
  const [selectedOffice, setSelectedOffice] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedMonth, setSelectedMonth] = useState((new Date().getMonth() + 1).toString().padStart(2, '0'));
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [showSchoolList, setShowSchoolList] = useState(false);

  // Group meals by date
  const mealsByDate = useMemo(() => {
    const grouped: Record<string, MealInfo[]> = {};
    meals.forEach(meal => {
      if (!grouped[meal.MLSV_YMD]) {
        grouped[meal.MLSV_YMD] = [];
      }
      grouped[meal.MLSV_YMD].push(meal);
    });
    return grouped;
  }, [meals]);

  const handleSearchSchools = async () => {
    if (!selectedOffice) {
      setError('지역(교육청)을 선택해주세요.');
      return;
    }
    if (!schoolName.trim()) {
      setError('학교명을 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await searchSchools(selectedOffice, schoolName);
      if (data.schoolInfo) {
        setSchools(data.schoolInfo[1].row);
        setShowSchoolList(true);
      } else {
        setError('검색된 학교가 없습니다.');
        setSchools([]);
      }
    } catch (err) {
      setError('학교 검색 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectSchool = (school: School) => {
    setSelectedSchool(school);
    setSchoolName(school.SCHUL_NM);
    setShowSchoolList(false);
  };

  const handleFetchMeals = async () => {
    if (!selectedSchool) {
      setError('먼저 학교를 검색하여 선택해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const yearMonth = `${selectedYear}${selectedMonth}`;
      const data = await getMeals(selectedSchool.ATPT_OFCDC_SC_CODE, selectedSchool.SD_SCHUL_CODE, yearMonth);
      if (data.mealServiceDietInfo) {
        setMeals(data.mealServiceDietInfo[1].row);
      } else {
        setMeals([]);
        setError('해당 월의 급식 정보가 없습니다.');
      }
    } catch (err) {
      setError('급식 정보를 가져오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatMealText = (text: string) => {
    return text.split('<br/>').map((item, idx) => {
      // Remove allergen codes like (5.6.10.)
      const cleaned = item.replace(/\([0-9.]+\)/g, '').trim();
      return <div key={idx} className="mb-1">{cleaned}</div>;
    });
  };

  const getDayOfWeek = (ymd: string) => {
    const year = parseInt(ymd.substring(0, 4));
    const month = parseInt(ymd.substring(4, 6)) - 1;
    const day = parseInt(ymd.substring(6, 8));
    const date = new Date(year, month, day);
    const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    return days[date.getDay()];
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-600 mb-2">우리학교 급식 찾기</h1>
        <p className="text-gray-600">전국에 있는 모든 학교의 급식 정보를 찾아보세요! 🍴</p>
        <p className="text-gray-500 text-sm mt-1">설정 탭에서 학교 정보를 저장하세요! 💾</p>
        <p className="text-green-500 text-xs mt-2">* 교육청 API 상태에 따라 정보 로딩이 다소 지연될 수 있습니다.</p>
      </div>

      {/* Search Controls */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">지역</label>
            <select 
              value={selectedOffice}
              onChange={(e) => setSelectedOffice(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none appearance-none bg-no-repeat bg-[right_1rem_center]"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236B7280\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1.5em' }}
            >
              <option value="">지역 선택</option>
              {EDUCATION_OFFICES.map(office => (
                <option key={office.code} value={office.code}>{office.name}</option>
              ))}
            </select>
          </div>
          
          <div className="space-y-2 relative">
            <label className="text-sm font-medium text-gray-500">학교명</label>
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="학교명을 입력하세요 (예: 가락고)"
                value={schoolName}
                onChange={(e) => {
                    setSchoolName(e.target.value);
                    if(selectedSchool && e.target.value !== selectedSchool.SCHUL_NM) {
                        setSelectedSchool(null);
                    }
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleSearchSchools()}
                className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              />
              <button 
                onClick={handleSearchSchools}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                검색
              </button>
            </div>
            
            {/* School Search Result Dropdown */}
            {showSchoolList && schools.length > 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                {schools.map(school => (
                  <div 
                    key={school.SD_SCHUL_CODE}
                    onClick={() => handleSelectSchool(school)}
                    className="p-3 hover:bg-green-50 cursor-pointer border-b last:border-0 border-gray-100"
                  >
                    <div className="font-medium text-gray-800">{school.SCHUL_NM}</div>
                    <div className="text-xs text-gray-500">{school.ATPT_OFCDC_SC_NM} | {school.LCTN_SC_NM}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">연도 선택</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
            >
              {YEARS.map(y => (
                <option key={y} value={y}>{y}년</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">월 선택</label>
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
            >
              {MONTHS.map(m => (
                <option key={m} value={m}>{parseInt(m)}월</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={handleFetchMeals}
          disabled={isLoading}
          className="w-full py-4 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            <>
              <span>🍽️ 급식 찾기</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-center animate-pulse">
          {error}
        </div>
      )}

      {/* Results Title */}
      {selectedSchool && meals.length > 0 && (
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-700 mb-1">{selectedSchool.SCHUL_NM}</h2>
          <p className="text-gray-500 font-medium">{selectedYear}년 {parseInt(selectedMonth)}월 급식표</p>
        </div>
      )}

      {/* Meals List */}
      <div className="space-y-12">
        {Object.keys(mealsByDate).sort().map(date => {
          const dateMeals = mealsByDate[date];
          const breakfast = dateMeals.find(m => m.MMEAL_SC_CODE === '1');
          const lunch = dateMeals.find(m => m.MMEAL_SC_CODE === '2');
          const dinner = dateMeals.find(m => m.MMEAL_SC_CODE === '3');
          
          return (
            <div key={date} className="overflow-hidden rounded-3xl shadow-sm border border-gray-100 bg-white">
              {/* Date Header */}
              <div className="bg-green-500 text-white px-6 py-3 flex justify-between items-center">
                <span className="text-lg font-bold">
                  {parseInt(date.substring(4, 6))}월 {parseInt(date.substring(6, 8))}일 <span className="font-normal text-sm ml-1 opacity-90">{getDayOfWeek(date)}</span>
                </span>
                <i className="far fa-file-alt opacity-80"></i>
              </div>

              {/* Meal Cards Container */}
              <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Breakfast Card */}
                <MealTypeCard 
                  title="조식" 
                  items={breakfast?.DDISH_NM} 
                  formatFunc={formatMealText} 
                  calories={breakfast?.CAL_INFO}
                />
                
                {/* Lunch Card */}
                <MealTypeCard 
                  title="중식" 
                  items={lunch?.DDISH_NM} 
                  formatFunc={formatMealText}
                  calories={lunch?.CAL_INFO}
                  highlighted={true}
                />
                
                {/* Dinner Card */}
                <MealTypeCard 
                  title="석식" 
                  items={dinner?.DDISH_NM} 
                  formatFunc={formatMealText}
                  calories={dinner?.CAL_INFO}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      {!isLoading && meals.length === 0 && !error && selectedSchool && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-gray-400">급식 데이터가 없습니다.<br/>다른 월을 조회해 보세요.</p>
          </div>
      )}
    </div>
  );
};

interface MealTypeCardProps {
  title: string;
  items?: string;
  formatFunc: (text: string) => React.ReactNode;
  calories?: string;
  highlighted?: boolean;
}

const MealTypeCard: React.FC<MealTypeCardProps> = ({ title, items, formatFunc, calories, highlighted }) => {
  return (
    <div className={`rounded-2xl p-6 flex flex-col items-center ${highlighted ? 'bg-green-50/50 border border-green-100' : 'bg-gray-50/50 border border-transparent'}`}>
      <h3 className={`text-sm font-bold mb-4 pb-2 border-b w-full text-center ${highlighted ? 'text-green-600 border-green-200' : 'text-gray-500 border-gray-200'}`}>
        {title}
      </h3>
      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[160px]">
        {items ? (
          <div className="text-center text-sm text-gray-700 leading-relaxed font-medium">
            {formatFunc(items)}
            {calories && <div className="mt-4 text-[10px] text-gray-400 font-normal">{calories}</div>}
          </div>
        ) : (
          <span className="text-gray-300 text-xs italic">제공 없음</span>
        )}
      </div>
    </div>
  );
};

export default App;
