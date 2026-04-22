import React, { useState } from 'react';
import { Target, Activity, Ruler } from 'lucide-react';
import { Progress } from './ui/progress';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(1);
  const [goals, setGoals] = useState<string[]>([]);
  const [activityLevel, setActivityLevel] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const fitnessGoals = [
    { id: 'fat-loss', label: 'Fat Loss', icon: '🔥' },
    { id: 'muscle-gain', label: 'Muscle Gain', icon: '💪' },
    { id: 'endurance', label: 'Endurance', icon: '🏃' },
  ];

  const activityLevels = [
    { id: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
    { id: 'light', label: 'Light', desc: '1-3 days per week' },
    { id: 'moderate', label: 'Moderate', desc: '3-5 days per week' },
    { id: 'active', label: 'Very Active', desc: '6-7 days per week' },
  ];

  const toggleGoal = (goalId: string) => {
    setGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(g => g !== goalId)
        : [...prev, goalId]
    );
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const canProceed = () => {
    if (step === 1) return goals.length > 0;
    if (step === 2) return activityLevel !== '';
    if (step === 3) return height !== '' && weight !== '';
    return false;
  };

  return (
    <div className="h-full relative overflow-hidden bg-gray-50">
      <div className="relative z-10 h-full flex flex-col p-4 pt-6">
        {/* Header */}
        <div className="w-full mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Setup Your Profile</h2>
            <span className="text-xs text-cyan-600 font-medium">{step} of {totalSteps}</span>
          </div>
          <Progress value={progress} className="h-1.5 bg-gray-200" />
        </div>

        {/* Content */}
        <div className="flex-1 w-full overflow-y-auto">
          <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-md">
            {/* Step 1: Goals */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mb-3 shadow-md">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">What are your fitness goals?</h3>
                  <p className="text-xs text-gray-600">Select one or more goals</p>
                </div>

                <div className="grid gap-3">
                  {fitnessGoals.map((goal) => (
                    <button
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`relative p-4 rounded-2xl border-2 transition-all ${
                        goals.includes(goal.id)
                          ? 'bg-cyan-50 border-cyan-500'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{goal.icon}</span>
                        <div className="flex-1 text-left">
                          <h4 className="text-base font-bold text-gray-900">{goal.label}</h4>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          goals.includes(goal.id) ? 'border-cyan-500 bg-cyan-500' : 'border-gray-300'
                        }`}>
                          {goals.includes(goal.id) && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Activity Level */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mb-3 shadow-md">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Activity Level</h3>
                  <p className="text-xs text-gray-600">How active are you currently?</p>
                </div>

                <div className="grid gap-3">
                  {activityLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setActivityLevel(level.id)}
                      className={`relative p-4 rounded-2xl border-2 transition-all text-left ${
                        activityLevel === level.id
                          ? 'bg-purple-50 border-purple-500'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <h4 className="text-base font-bold text-gray-900 mb-0.5">{level.label}</h4>
                      <p className="text-gray-600 text-xs">{level.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Body Metrics */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-3 shadow-md">
                    <Ruler className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Body Metrics</h3>
                  <p className="text-xs text-gray-600">Help us personalize your experience</p>
                </div>

                <div className="space-y-4">
                  {/* Height */}
                  <div>
                    <label className="block text-gray-900 text-sm mb-2 font-medium">Height (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="175"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:border-cyan-500 focus:bg-white outline-none transition-all"
                    />
                  </div>

                  {/* Weight */}
                  <div>
                    <label className="block text-gray-900 text-sm mb-2 font-medium">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="70"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:border-cyan-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-5 py-3 text-sm bg-gray-100 border border-gray-200 rounded-2xl text-gray-700 font-medium hover:bg-gray-50 transition-all"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex-1 py-3 text-sm rounded-2xl font-semibold transition-all ${
                  canProceed()
                    ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {step === totalSteps ? 'Complete' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}