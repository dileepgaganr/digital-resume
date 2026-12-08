/** Career started December 2012. Everything that shows years of experience reads from here. */
export const CAREER_START = new Date(2012, 11, 1);

/** Whole years since CAREER_START — rolls over automatically every December. */
export function yearsOfExperience(now: Date = new Date()): number {
  let years = now.getFullYear() - CAREER_START.getFullYear();
  if (now.getMonth() < CAREER_START.getMonth()) years--;
  return Math.max(years, 0);
}

/** e.g. "14+" */
export const YOE = `${yearsOfExperience()}+`;
