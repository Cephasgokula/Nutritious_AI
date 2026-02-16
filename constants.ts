import { ActivityLevel, DietType, HealthGoal } from './types';

export const ACTIVITY_LEVELS = Object.values(ActivityLevel);
export const HEALTH_GOALS = Object.values(HealthGoal);
export const DIET_TYPES = Object.values(DietType);

export const INITIAL_PROFILE = {
  age: 30,
  weight: 70,
  height: 170,
  gender: 'Male' as const,
  activityLevel: ActivityLevel.Moderate,
  goal: HealthGoal.LoseWeight,
  budget: 'Medium ($100-$150/week)',
  location: 'USA',
  dietType: DietType.Anything,
  allergies: '',
  dislikes: '',
};