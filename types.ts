export interface UserProfile {
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: 'Male' | 'Female' | 'Other';
  activityLevel: ActivityLevel;
  goal: HealthGoal;
  budget: string;
  location: string;
  dietType: DietType;
  allergies: string;
  dislikes: string;
}

export enum ActivityLevel {
  Sedentary = 'Sedentary (little or no exercise)',
  Light = 'Lightly active (1-3 days/week)',
  Moderate = 'Moderately active (3-5 days/week)',
  Active = 'Active (6-7 days/week)',
  VeryActive = 'Very active (physical job or 2x/day training)',
}

export enum HealthGoal {
  LoseWeight = 'Lose Weight',
  Maintain = 'Maintain Weight',
  GainMuscle = 'Gain Muscle',
  ImproveEnergy = 'Improve Energy',
  HeartHealth = 'Heart Health',
}

export enum DietType {
  Anything = 'Anything',
  Vegetarian = 'Vegetarian',
  Vegan = 'Vegan',
  Keto = 'Keto',
  Paleo = 'Paleo',
  Mediterranean = 'Mediterranean',
  GlutenFree = 'Gluten Free',
}

export interface MacroNutrients {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface Meal {
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  name: string;
  description: string;
  portion: string;
  ingredients: string[];
  macros: MacroNutrients;
}

export interface DayPlan {
  day: number;
  dayName: string; // e.g., "Monday"
  meals: Meal[];
  dailyTotals: MacroNutrients;
}

export interface ShoppingCategory {
  category: string;
  items: string[];
}

export interface GeneratedPlan {
  tdee: number;
  targetCalories: number;
  summary: string;
  days: DayPlan[];
  shoppingList: ShoppingCategory[];
}

export type WizardStep = 'profile' | 'goals' | 'preferences' | 'loading' | 'results';