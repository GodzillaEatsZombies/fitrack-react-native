// screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    thisWeek: 0,
    totalCalories: 0,
    streak: 0
  });

  // Reload data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadWorkouts();
    }, [])
  );

  const loadWorkouts = async () => {
    try {
      const stored = await AsyncStorage.getItem('workouts');
      if (stored) {
        const parsed = JSON.parse(stored);
        setWorkouts(parsed);
        calculateStats(parsed);
      }
    } catch (error) {
      console.log('Error loading workouts:', error);
    }
  };

  const calculateStats = (workoutList) => {
    const thisWeek = workoutList.filter(w => {
      const workoutDate = new Date(w.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return workoutDate > weekAgo;
    }).length;

    const totalCalories = workoutList.reduce((sum, w) => sum + (w.calories || 0), 0);
    
    // Calculate streak (consecutive days with workouts)
    const streak = calculateStreak(workoutList);

    setStats({
      thisWeek,
      totalCalories,
      streak
    });
  };

  const calculateStreak = (workoutList) => {
    if (workoutList.length === 0) return 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let streak = 0;
    let checkDate = new Date(today);
    
    // Check up to 30 days back
    for (let i = 0; i < 30; i++) {
      const hasWorkout = workoutList.some(w => {
        const workoutDate = new Date(w.date);
        workoutDate.setHours(0, 0, 0, 0);
        return workoutDate.getTime() === checkDate.getTime();
      });
      
      if (hasWorkout) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (i === 0) {
        // If no workout today, check if there was one yesterday
        checkDate.setDate(checkDate.getDate() - 1);
        const hadYesterday = workoutList.some(w => {
          const workoutDate = new Date(w.date);
          workoutDate.setHours(0, 0, 0, 0);
          return workoutDate.getTime() === checkDate.getTime();
        });
        if (!hadYesterday) break;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWorkouts();
    setRefreshing(false);
  };

  const getWorkoutEmoji = (type) => {
    if (type?.includes('Running')) return '🏃‍♂️';
    if (type?.includes('Cycling')) return '🚴‍♂️';
    if (type?.includes('Weight')) return '🏋️‍♂️';
    if (type?.includes('Yoga')) return '🧘‍♀️';
    if (type?.includes('Swimming')) return '🏊‍♂️';
    if (type?.includes('Boxing')) return '🥊';
    return '💪';
  };

  return (
    <ScrollView 
      className="flex-1 bg-slate-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Hero Header */}
      <View className="bg-indigo-600 px-6 pt-4 pb-12">
        <Text className="text-white text-3xl font-bold mb-1">Welcome Back! 💪</Text>
        <Text className="text-indigo-200 text-base">Let's crush today's goals</Text>
      </View>

      {/* Stats Cards */}
      <View className="px-6 -mt-6 mb-6">
        <View className="bg-white rounded-2xl shadow-lg p-6">
          <View className="flex-row justify-between">
            <View className="flex-1 items-center">
              <Text className="text-3xl font-bold text-indigo-600">{stats.thisWeek}</Text>
              <Text className="text-gray-500 text-sm mt-1">This Week</Text>
            </View>
            <View className="flex-1 items-center border-l border-r border-gray-200">
              <Text className="text-3xl font-bold text-orange-500">{stats.totalCalories}</Text>
              <Text className="text-gray-500 text-sm mt-1">Calories</Text>
            </View>
            <View className="flex-1 items-center">
              <Text className="text-3xl font-bold text-pink-500">{stats.streak}</Text>
              <Text className="text-gray-500 text-sm mt-1">Day Streak</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Log Workout Button */}
      <View className="px-6 mb-6">
        <TouchableOpacity 
          className="bg-indigo-600 rounded-2xl py-4 items-center shadow-lg"
          onPress={() => navigation.navigate('LogWorkout')}
          activeOpacity={0.8}
        >
          <Text className="text-white text-lg font-bold">+ Log Workout</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Workouts */}
      <View className="px-6 mb-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-800">Recent Workouts</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Stats')}>
            <Text className="text-indigo-600 font-semibold">View All →</Text>
          </TouchableOpacity>
        </View>

        {workouts.length === 0 ? (
          <View className="bg-white rounded-2xl p-8 items-center shadow-sm">
            <Text className="text-6xl mb-4">🏃‍♂️</Text>
            <Text className="text-gray-800 text-lg font-semibold mb-2">No workouts yet!</Text>
            <Text className="text-gray-500 text-center text-base">
              Tap the button above to log your first workout.
            </Text>
          </View>
        ) : (
          workouts.slice(0, 5).map((workout, index) => (
            <View key={index} className="bg-white rounded-2xl p-4 mb-3 shadow-sm flex-row items-center">
              <View className="w-12 h-12 rounded-xl bg-indigo-100 items-center justify-center mr-4">
                <Text className="text-2xl">{getWorkoutEmoji(workout.type)}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-gray-800">
                  {workout.type?.replace(/^[^\s]+\s/, '')}
                </Text>
                <Text className="text-gray-500 text-sm">{workout.duration} min • {new Date(workout.date).toLocaleDateString()}</Text>
              </View>
              <View className="items-end">
                <Text className="text-indigo-600 font-bold text-lg">{workout.calories || 0}</Text>
                <Text className="text-gray-400 text-xs">cal</Text>
              </View>
            </View>
          ))
        )}
      </View>

      {/* Quick Actions */}
      <View className="px-6 mb-8">
        <Text className="text-xl font-bold text-gray-800 mb-4">Quick Actions</Text>
        <View className="flex-row">
          <TouchableOpacity 
            className="flex-1 bg-white rounded-2xl p-4 mr-2 shadow-sm items-center"
            onPress={() => navigation.navigate('Workouts')}
            activeOpacity={0.8}
          >
            <Text className="text-3xl mb-2">📋</Text>
            <Text className="text-gray-800 font-semibold">Routines</Text>
            <Text className="text-gray-500 text-xs mt-1">Browse workouts</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className="flex-1 bg-white rounded-2xl p-4 ml-2 shadow-sm items-center"
            onPress={() => navigation.navigate('Stats')}
            activeOpacity={0.8}
          >
            <Text className="text-3xl mb-2">📊</Text>
            <Text className="text-gray-800 font-semibold">Statistics</Text>
            <Text className="text-gray-500 text-xs mt-1">View progress</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Motivational Footer */}
      <View className="px-6 pb-8 items-center">
        <Text className="text-gray-400 text-sm">Every workout counts! 🔥</Text>
      </View>
    </ScrollView>
  );
}