import React from 'react';
import { Dumbbell, Clock, Flame } from 'lucide-react';

interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  duration?: string;
}

interface WorkoutCardProps {
  data: {
    title: string;
    exercises: Exercise[];
    duration?: string;
    calories?: number;
  };
}

export function WorkoutCard({ data }: WorkoutCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Dumbbell className="w-4 h-4 text-white" />
          </div>
          <h4 className="text-sm font-bold text-gray-900">{data.title}</h4>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-3">
        {data.duration && (
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3 h-3 text-cyan-500" />
            <span className="text-gray-700">{data.duration}</span>
          </div>
        )}
        {data.calories && (
          <div className="flex items-center gap-1.5 text-xs">
            <Flame className="w-3 h-3 text-orange-500" />
            <span className="text-gray-700">{data.calories} cal</span>
          </div>
        )}
      </div>

      {/* Exercises List */}
      <div className="space-y-2">
        {data.exercises.map((exercise, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-2.5 bg-gray-50 border border-gray-100 rounded-xl"
          >
            <span className="text-gray-900 text-sm font-medium">{exercise.name}</span>
            <span className="text-cyan-600 text-xs font-semibold">
              {exercise.sets && exercise.reps && `${exercise.sets} × ${exercise.reps}`}
              {exercise.duration && exercise.duration}
            </span>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <button className="w-full mt-3 py-2.5 text-sm bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-semibold hover:shadow-md transition-all active:scale-95">
        Start Workout
      </button>
    </div>
  );
}