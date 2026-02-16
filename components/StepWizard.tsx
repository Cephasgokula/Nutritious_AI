import React from 'react';
import { UserProfile, ActivityLevel, HealthGoal, DietType } from '../types';
import { ACTIVITY_LEVELS, HEALTH_GOALS, DIET_TYPES } from '../constants';
import { Icons } from './Icons';

interface StepWizardProps {
  step: number;
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  nextStep: () => void;
  prevStep: () => void;
  isGenerating: boolean;
}

export const StepWizard: React.FC<StepWizardProps> = ({ 
  step, 
  profile, 
  setProfile, 
  nextStep, 
  prevStep,
  isGenerating
}) => {
  
  const handleChange = (field: keyof UserProfile, value: any) => {
    setProfile({ ...profile, [field]: value });
  };

  if (step === 1) {
    return (
      <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Icons.User className="text-primary-600" /> Personal Stats
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input 
              type="number" 
              value={profile.age} 
              onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select 
              value={profile.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
            <div className="relative">
              <Icons.Scale className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="number" 
                value={profile.weight} 
                onChange={(e) => handleChange('weight', parseFloat(e.target.value) || 0)}
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-400 font-bold text-sm">H</span>
              <input 
                type="number" 
                value={profile.height} 
                onChange={(e) => handleChange('height', parseFloat(e.target.value) || 0)}
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Activity Level</label>
            <select 
              value={profile.activityLevel}
              onChange={(e) => handleChange('activityLevel', e.target.value as ActivityLevel)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
            >
              {ACTIVITY_LEVELS.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="flex justify-end pt-4">
          <button 
            onClick={nextStep}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition shadow-lg hover:shadow-xl"
          >
            Next Step <Icons.ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Icons.Target className="text-primary-600" /> Goals & Budget
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Health Goal</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {HEALTH_GOALS.map(goal => (
                <div 
                  key={goal}
                  onClick={() => handleChange('goal', goal)}
                  className={`cursor-pointer p-3 border rounded-lg text-center transition ${profile.goal === goal ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' : 'border-gray-200 hover:border-primary-300'}`}
                >
                  {goal}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Budget (Weekly)</label>
            <div className="relative">
              <Icons.DollarSign className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={profile.budget} 
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="e.g. $150, Low, Medium"
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location (City/Region)</label>
            <div className="relative">
              <Icons.MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={profile.location} 
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="e.g. New York, Tokyo"
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <button 
            onClick={prevStep}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-4 py-3 font-medium transition"
          >
            <Icons.ChevronLeft size={20} /> Back
          </button>
          <button 
            onClick={nextStep}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition shadow-lg hover:shadow-xl"
          >
            Next Step <Icons.ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Icons.Leaf className="text-primary-600" /> Preferences
        </h2>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Diet Type</label>
             <div className="flex flex-wrap gap-2">
              {DIET_TYPES.map(diet => (
                <button
                  key={diet}
                  onClick={() => handleChange('dietType', diet)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    profile.dietType === diet 
                      ? 'bg-primary-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Allergies</label>
            <div className="relative">
              <Icons.AlertCircle className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={profile.allergies} 
                onChange={(e) => handleChange('allergies', e.target.value)}
                placeholder="e.g. Peanuts, Shellfish, Gluten"
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dislikes / Exclusions</label>
            <div className="relative">
              <Icons.ThumbsDown className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={profile.dislikes} 
                onChange={(e) => handleChange('dislikes', e.target.value)}
                placeholder="e.g. Mushrooms, Olives, Spicy food"
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <button 
            onClick={prevStep}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-4 py-3 font-medium transition"
          >
            <Icons.ChevronLeft size={20} /> Back
          </button>
          <button 
            onClick={nextStep}
            disabled={isGenerating}
            className={`flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-bold text-lg transition shadow-lg hover:shadow-xl ${isGenerating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isGenerating ? 'Generating Plan...' : 'Generate My Plan'} <Icons.Activity size={20} />
          </button>
        </div>
      </div>
    );
  }

  return null;
};