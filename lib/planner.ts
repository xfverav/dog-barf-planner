export type ActivityLevel = "low" | "medium" | "high";
export type Goal = "lose_weight" | "maintain" | "gain_weight";

export interface DogProfile {
  name: string;
  ageYears: number;
  weightKg: number;
  breed: string;
  activityLevel: ActivityLevel;
  hasAllergies: boolean;
  allergies: string; // free text (e.g. "chicken, beef")
  goal: Goal;
}

export interface PlanResult {
  dailyCalories: number;
  dailyFoodGrams: number;
  proteinPercent: number;
  fatPercent: number;
  veggiePercent: number;
  notes: string;
}

/**
 * Very simple calories calculator.
 * In the future you can refine this using more accurate formulas / your spreadsheet.
 */
export function calculateDailyCalories(profile: DogProfile): number {
  let caloriesPerKg: number;

  switch (profile.activityLevel) {
    case "low":
      caloriesPerKg = 40;
      break;
    case "high":
      caloriesPerKg = 60;
      break;
    case "medium":
    default:
      caloriesPerKg = 50;
      break;
  }

  let calories = caloriesPerKg * profile.weightKg;

  if (profile.goal === "lose_weight") {
    calories *= 0.9;
  } else if (profile.goal === "gain_weight") {
    calories *= 1.1;
  }

  return Math.round(calories);
}

/**
 * Simple BARF style macro composition.
 * These numbers are just a starting point and should be refined with your research.
 */
export function generatePlan(profile: DogProfile): PlanResult {
  const dailyCalories = calculateDailyCalories(profile);

  // Rough assumption: ~1 kcal per gram of food for a simple approximation
  const dailyFoodGrams = Math.round(dailyCalories);

  let proteinPercent = 65;
  let fatPercent = 20;
  let veggiePercent = 15;

  if (profile.goal === "lose_weight") {
    // a bit more lean / veggies for weight loss
    proteinPercent = 60;
    fatPercent = 15;
    veggiePercent = 25;
  } else if (profile.goal === "gain_weight") {
    // a bit more fat for weight gain
    proteinPercent = 65;
    fatPercent = 25;
    veggiePercent = 10;
  }

  const notesParts: string[] = [];

  if (profile.hasAllergies && profile.allergies.trim().length > 0) {
    notesParts.push(
      `Avoid ingredients containing: ${profile.allergies.trim()}.`
    );
  }

  if (profile.ageYears < 1) {
    notesParts.push("Puppies have special needs – confirm with your vet.");
  } else if (profile.ageYears > 8) {
    notesParts.push("Senior dogs may need regular bloodwork and vet checks.");
  }

  notesParts.push(
    "Introduce any new diet gradually over 7–10 days and monitor stool quality, energy levels, and skin/coat."
  );

  return {
    dailyCalories,
    dailyFoodGrams,
    proteinPercent,
    fatPercent,
    veggiePercent,
    notes: notesParts.join(" "),
  };
}

