// screens/WorkoutsScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Animated } from 'react-native';

const workoutRoutines = [
  {
    id: 1,
    name: 'Beginner Full Body',
    difficulty: 'Beginner',
    duration: '25 min',
    calories: '150-200',
    color: '#10b981',
    emoji: '🌱',
    exercises: [
      { name: 'Jumping Jacks', reps: '30 seconds' },
      { name: 'Bodyweight Squats', reps: '12 reps' },
      { name: 'Push-ups (knee)', reps: '10 reps' },
      { name: 'Lunges', reps: '10 each leg' },
      { name: 'Plank Hold', reps: '20 seconds' },
      { name: 'Mountain Climbers', reps: '20 seconds' },
    ],
  },
  {
    id: 2,
    name: 'HIIT Cardio Blast',
    difficulty: 'Intermediate',
    duration: '20 min',
    calories: '250-350',
    color: '#f97316',
    emoji: '🔥',
    exercises: [
      { name: 'Burpees', reps: '45 sec on, 15 sec rest' },
      { name: 'High Knees', reps: '45 sec on, 15 sec rest' },
      { name: 'Jump Squats', reps: '45 sec on, 15 sec rest' },
      { name: 'Mountain Climbers', reps: '45 sec on, 15 sec rest' },
      { name: 'Tuck Jumps', reps: '45 sec on, 15 sec rest' },
      { name: 'Sprint in Place', reps: '45 sec on, 15 sec rest' },
    ],
  },
  {
    id: 3,
    name: 'Upper Body Strength',
    difficulty: 'Intermediate',
    duration: '35 min',
    calories: '200-280',
    color: '#3b82f6',
    emoji: '💪',
    exercises: [
      { name: 'Push-ups', reps: '3 x 15 reps' },
      { name: 'Diamond Push-ups', reps: '3 x 10 reps' },
      { name: 'Pike Push-ups', reps: '3 x 12 reps' },
      { name: 'Tricep Dips', reps: '3 x 12 reps' },
      { name: 'Plank to Push-up', reps: '3 x 10 reps' },
      { name: 'Superman Hold', reps: '3 x 30 seconds' },
    ],
  },
  {
    id: 4,
    name: 'Core Crusher',
    difficulty: 'Intermediate',
    duration: '15 min',
    calories: '100-150',
    color: '#8b5cf6',
    emoji: '🎯',
    exercises: [
      { name: 'Crunches', reps: '20 reps' },
      { name: 'Bicycle Crunches', reps: '20 each side' },
      { name: 'Leg Raises', reps: '15 reps' },
      { name: 'Plank Hold', reps: '45 seconds' },
      { name: 'Side Plank', reps: '30 sec each side' },
      { name: 'Russian Twists', reps: '20 each side' },
    ],
  },
  {
    id: 5,
    name: 'Leg Day Destroyer',
    difficulty: 'Advanced',
    duration: '40 min',
    calories: '300-400',
    color: '#ef4444',
    emoji: '🦵',
    exercises: [
      { name: 'Squats', reps: '4 x 20 reps' },
      { name: 'Jump Squats', reps: '3 x 15 reps' },
      { name: 'Walking Lunges', reps: '3 x 20 steps' },
      { name: 'Bulgarian Split Squats', reps: '3 x 12 each' },
      { name: 'Calf Raises', reps: '4 x 25 reps' },
      { name: 'Wall Sit', reps: '3 x 45 seconds' },
    ],
  },
  {
    id: 6,
    name: 'Yoga Flow',
    difficulty: 'Beginner',
    duration: '30 min',
    calories: '100-150',
    color: '#14b8a6',
    emoji: '🧘',
    exercises: [
      { name: 'Sun Salutation A', reps: '5 rounds' },
      { name: 'Warrior I & II', reps: '1 min each side' },
      { name: 'Triangle Pose', reps: '45 sec each side' },
      { name: 'Downward Dog', reps: '1 minute' },
      { name: 'Pigeon Pose', reps: '1 min each side' },
      { name: 'Savasana', reps: '3 minutes' },
    ],
  },
];

export default function WorkoutsScreen() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return { bg: '#d1fae5', text: '#059669' };
      case 'Intermediate':
        return { bg: '#ffedd5', text: '#ea580c' };
      case 'Advanced':
        return { bg: '#fee2e2', text: '#dc2626' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280' };
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="bg-indigo-600 px-6 pt-4 pb-8">
        <Text className="text-white text-2xl font-bold mb-1">Workout Routines</Text>
        <Text className="text-indigo-200 text-base">Choose a routine and get moving!</Text>
      </View>

      {/* Quick Stats */}
      <View className="px-6 -mt-4 mb-4">
        <View className="bg-white rounded-2xl shadow-lg p-4 flex-row justify-around">
          <View className="items-center">
            <Text className="text-2xl font-bold text-indigo-600">6</Text>
            <Text className="text-gray-500 text-xs">Routines</Text>
          </View>
          <View className="items-center border-l border-gray-200 pl-6">
            <Text className="text-2xl font-bold text-emerald-600">2</Text>
            <Text className="text-gray-500 text-xs">Beginner</Text>
          </View>
          <View className="items-center border-l border-gray-200 pl-6">
            <Text className="text-2xl font-bold text-orange-500">3</Text>
            <Text className="text-gray-500 text-xs">Intermediate</Text>
          </View>
          <View className="items-center border-l border-gray-200 pl-6">
            <Text className="text-2xl font-bold text-red-500">1</Text>
            <Text className="text-gray-500 text-xs">Advanced</Text>
          </View>
        </View>
      </View>

      {/* Workout Cards */}
      <View className="px-6 pb-8">
        {workoutRoutines.map((routine) => {
          const isExpanded = expandedId === routine.id;
          const diffStyle = getDifficultyStyle(routine.difficulty);
          
          return (
            <TouchableOpacity
              key={routine.id}
              className="bg-white rounded-2xl shadow-md mb-4 overflow-hidden"
              onPress={() => toggleExpand(routine.id)}
              activeOpacity={0.95}
            >
              {/* Card Header */}
              <View className="flex-row">
                {/* Color Accent Bar */}
                <View 
                  style={{ backgroundColor: routine.color, width: 5 }} 
                />
                
                <View className="flex-1 p-4">
                  {/* Title Row */}
                  <View className="flex-row justify-between items-center">
                    <View className="flex-row items-center flex-1">
                      <View 
                        className="w-10 h-10 rounded-xl items-center justify-center mr-3"
                        style={{ backgroundColor: routine.color + '20' }}
                      >
                        <Text className="text-xl">{routine.emoji}</Text>
                      </View>
                      <Text className="text-lg font-bold text-gray-800 flex-1">{routine.name}</Text>
                    </View>
                    
                    {/* Chevron Icon */}
                    <View 
                      className="w-8 h-8 rounded-full items-center justify-center"
                      style={{ backgroundColor: isExpanded ? '#6366f1' : '#f3f4f6' }}
                    >
                      <Text style={{ color: isExpanded ? '#fff' : '#9ca3af', fontSize: 12, fontWeight: 'bold' }}>
                        {isExpanded ? '▲' : '▼'}
                      </Text>
                    </View>
                  </View>
                  
                  {/* Meta Info Row */}
                  <View className="flex-row items-center mt-3 ml-13">
                    <View 
                      className="px-2 py-1 rounded-full mr-3"
                      style={{ backgroundColor: diffStyle.bg }}
                    >
                      <Text style={{ color: diffStyle.text, fontSize: 11, fontWeight: '600' }}>
                        {routine.difficulty}
                      </Text>
                    </View>
                    <Text className="text-gray-500 text-sm mr-3">⏱ {routine.duration}</Text>
                    <Text className="text-gray-500 text-sm">🔥 {routine.calories} cal</Text>
                  </View>

                  {/* Expanded Exercise List */}
                  {isExpanded && (
                    <View className="mt-4 pt-4 border-t border-gray-100">
                      <Text className="text-xs font-bold text-gray-500 mb-3 tracking-wide">EXERCISES</Text>
                      {routine.exercises.map((exercise, index) => (
                        <View
                          key={index}
                          className="flex-row justify-between items-center py-3"
                          style={{ 
                            borderBottomWidth: index < routine.exercises.length - 1 ? 1 : 0,
                            borderBottomColor: '#f3f4f6'
                          }}
                        >
                          <View className="flex-row items-center flex-1">
                            <View 
                              className="w-7 h-7 rounded-full items-center justify-center mr-3"
                              style={{ backgroundColor: routine.color + '20' }}
                            >
                              <Text style={{ color: routine.color, fontSize: 12, fontWeight: 'bold' }}>
                                {index + 1}
                              </Text>
                            </View>
                            <Text className="text-gray-700 flex-1">{exercise.name}</Text>
                          </View>
                          <View className="bg-indigo-50 px-3 py-1 rounded-lg">
                            <Text className="text-indigo-600 font-semibold text-sm">{exercise.reps}</Text>
                          </View>
                        </View>
                      ))}
                      
                      {/* Start Workout Button */}
                      <TouchableOpacity 
                        className="rounded-xl py-4 mt-4 items-center"
                        style={{ backgroundColor: routine.color }}
                        activeOpacity={0.8}
                      >
                        <Text className="text-white font-bold text-base">Start Workout</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}