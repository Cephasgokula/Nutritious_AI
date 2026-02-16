import React, { useState } from 'react';
import { UserProfile, GeneratedPlan } from './types';
import { INITIAL_PROFILE } from './constants';
import { StepWizard } from './components/StepWizard';
import { PlanDisplay } from './components/PlanDisplay';
import { generateMealPlan } from './services/geminiService';
import { Icons } from './components/Icons';

function App() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = async () => {
    if (step === 3) {
      setIsGenerating(true);
      setError(null);
      try {
        const generatedPlan = await generateMealPlan(profile);
        setPlan(generatedPlan);
        setStep(4);
      } catch (err: any) {
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setIsGenerating(false);
      }
    } else {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const resetApp = () => {
    setStep(1);
    setPlan(null);
    setProfile(INITIAL_PROFILE);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 font-sans text-gray-900 pb-12">
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-2 rounded-lg text-white">
              <Icons.Leaf size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-teal-600">
              NutriGenius AI
            </span>
          </div>
          {step < 4 && (
            <div className="text-sm font-medium text-gray-500">
              Step {step} of 3
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {error && (
          <div className="max-w-2xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <Icons.AlertCircle size={20} /> {error}
          </div>
        )}

        {/* Wizard View */}
        {step < 4 && (
          <div className="max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8 relative">
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                <div style={{ width: `${(step / 3) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-500 transition-all duration-500"></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
              <StepWizard 
                step={step} 
                profile={profile} 
                setProfile={setProfile}
                nextStep={handleNext}
                prevStep={handlePrev}
                isGenerating={isGenerating}
              />
            </div>
          </div>
        )}

        {/* Loading Overlay (if generating) */}
        {isGenerating && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
             <div className="bg-white p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-sm text-center">
               <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
               <h3 className="text-xl font-bold text-gray-800 mb-2">Crafting Your Plan</h3>
               <p className="text-gray-500">Analyzing your nutritional needs, checking ingredients, and optimizing macros...</p>
             </div>
          </div>
        )}

        {/* Results View */}
        {step === 4 && plan && (
          <PlanDisplay plan={plan} reset={resetApp} />
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 text-center mt-12 text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} NutriGenius AI. Not medical advice. Consult a doctor before starting a new diet.</p>
      </footer>
    </div>
  );
}

export default App;