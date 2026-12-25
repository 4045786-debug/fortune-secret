import { getTopTenGods } from './saju.js';

const FAMILY_BY_TEN_GOD={식신:'maker',상관:'maker',편재:'operator',정재:'operator',편관:'manager',정관:'manager',편인:'analyst',정인:'analyst',비견:'solo',겁재:'solo'};

export function getCareerRecommendation(chart){
  const tenGod=getTopTenGods(chart?.tenGods)[0]||chart?.gyeokguk?.tenGod||'비견';
  return {tenGod,family:FAMILY_BY_TEN_GOD[tenGod]||'analyst'};
}
