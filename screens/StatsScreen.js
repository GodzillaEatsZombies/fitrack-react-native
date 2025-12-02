// screens/StatsScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function StatsScreen() {
  const [workouts, setWorkouts] = useState([]);
  const [weeklyData, setWeeklyData] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    totalMinutes: 0,
    avgDuration: 0,
    thisWeek: 0,
    lastWeek: 0,
  });

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const stored = await AsyncStorage.getItem('workouts');
      if (stored) {
        const parsed = JSON.parse(stored);
        setWorkouts(parsed);
        calculateStats(parsed);
        calculateWeeklyData(parsed);
      }
    } catch (error) {
      console.log('Error loading workouts:', error);
    }
  };

  const calculateStats = (workoutList) => {
    const totalWorkouts = workoutList.length;
    const totalCalories = workoutList.reduce((sum, w) => sum + (w.calories || 0), 0);
    const totalMinutes = workoutList.reduce((sum, w) => sum + (w.duration || 0), 0);
    const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0;

    // This week
    const now = new Date();
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    weekStart.setHours(0, 0, 0, 0);

    const thisWeek = workoutList.filter((w) => new Date(w.date) >= weekStart).length;

    // Last week
    const lastWeekStart = new Date(weekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);
    const lastWeekEnd = new Date(weekStart);

    const lastWeek = workoutList.filter((w) => {
      const d = new Date(w.date);
      return d >= lastWeekStart && d < lastWeekEnd;
    }).length;

    setStats({
      totalWorkouts,
      totalCalories,
      totalMinutes,
      avgDuration,
      thisWeek,
      lastWeek,
    });
  };

  const calculateWeeklyData = (workoutList) => {
    const now = new Date();
    const weekData = [0, 0, 0, 0, 0, 0, 0];

    // Get start of current week (Sunday)
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);

    workoutList.forEach((workout) => {
      const workoutDate = new Date(workout.date);
      if (workoutDate >= weekStart) {
        const dayIndex = workoutDate.getDay();
        weekData[dayIndex]++;
      }
    });

    setWeeklyData(weekData);
  };

  const getWorkoutTypeStats = () => {
    const typeCounts = {};
    workouts.forEach((w) => {
      const type = w.type || 'Other';
      typeCounts[type] = (typeCounts[type] || 0) + 1;
    });

    return Object.entries(typeCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  };

  const achievements = [
    {
      emoji: '🌟',
      title: 'First Workout',
      description: 'Complete your first workout',
      unlocked: stats.totalWorkouts >= 1,
    },
    {
      emoji: '🔥',
      title: 'On Fire',
      description: 'Complete 5 workouts',
      unlocked: stats.totalWorkouts >= 5,
    },
    {
      emoji: '💯',
      title: 'Century Club',
      description: 'Burn 1000+ calories total',
      unlocked: stats.totalCalories >= 1000,
    },
    {
      emoji: '🏆',
      title: 'Dedicated',
      description: 'Complete 10 workouts',
      unlocked: stats.totalWorkouts >= 10,
    },
    {
      emoji: '⚡',
      title: 'Power Hour',
      description: 'Log 60+ minutes in one workout',
      unlocked: workouts.some((w) => w.duration >= 60),
    },
    {
      emoji: '📅',
      title: 'Weekly Warrior',
      description: 'Complete 4+ workouts in a week',
      unlocked: stats.thisWeek >= 4,
    },
  ];

  const maxBarHeight = 80;
  const maxWorkouts = Math.max(...weeklyData, 1);

  return (
    <ScrollView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="bg-indigo-600 px-6 pt-4 pb-8">
        <Text className="text-white text-2xl font-bold mb-1">Your Progress</Text>
        <Text className="text-indigo-200 text-base">Track your fitness journey</Text>
      </View>

      {/* Main Stats Cards */}
      <View className="px-6 -mt-4 mb-4">
        <View className="bg-white rounded-2xl shadow-lg p-4">
          <View className="flex-row flex-wrap">
            <View className="w-1/2 p-2">
              <View className="bg-indigo-50 rounded-xl p-4 items-center">
                <Text className="text-3xl font-bold text-indigo-600">{stats.totalWorkouts}</Text>
                <Text className="text-gray-600 text-sm mt-1">Total Workouts</Text>
              </View>
            </View>
            <View className="w-1/2 p-2">
              <View className="bg-orange-50 rounded-xl p-4 items-center">
                <Text className="text-3xl font-bold text-orange-600">{stats.totalCalories.toLocaleString()}</Text>
                <Text className="text-gray-600 text-sm mt-1">Calories Burned</Text>
              </View>
            </View>
            <View className="w-1/2 p-2">
              <View className="bg-emerald-50 rounded-xl p-4 items-center">
                <Text className="text-3xl font-bold text-emerald-600">{stats.totalMinutes}</Text>
                <Text className="text-gray-600 text-sm mt-1">Total Minutes</Text>
              </View>
            </View>
            <View className="w-1/2 p-2">
              <View className="bg-purple-50 rounded-xl p-4 items-center">
                <Text className="text-3xl font-bold text-purple-600">{stats.avgDuration}</Text>
                <Text className="text-gray-600 text-sm mt-1">Avg. Duration</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Weekly Chart */}
      <View className="px-6 mb-6">
        <View className="bg-white rounded-2xl shadow-md p-5">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-800">This Week</Text>
            <View className="flex-row items-center">
              <Text className="text-indigo-600 font-bold text-lg">{stats.thisWeek}</Text>
              <Text className="text-gray-500 ml-1">workouts</Text>
            </View>
          </View>

          {/* Bar Chart */}
          <View className="flex-row justify-between items-end h-24 mb-2">
            {weeklyData.map((count, index) => {
              const isToday = index === new Date().getDay();
              const barHeight = count > 0 ? (count / maxWorkouts) * maxBarHeight : 4;

              return (
                <View key={index} className="items-center flex-1 mx-1">
                  <Text className="text-xs text-gray-500 mb-1">{count > 0 ? count : ''}</Text>
                  <View
                    className={`w-full rounded-t-lg ${
                      count > 0
                        ? isToday
                          ? 'bg-indigo-600'
                          : 'bg-indigo-400'
                        : 'bg-gray-200'
                    }`}
                    style={{ height: barHeight }}
                  />
                </View>
              );
            })}
          </View>

          {/* Day Labels */}
          <View className="flex-row justify-between">
            {days.map((day, index) => {
              const isToday = index === new Date().getDay();
              return (
                <View key={index} className="flex-1 items-center">
                  <Text
                    className={`text-xs ${
                      isToday ? 'text-indigo-600 font-bold' : 'text-gray-500'
                    }`}
                  >
                    {day}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* Week Comparison */}
          <View className="flex-row justify-center items-center mt-4 pt-4 border-t border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-gray-500 text-sm">vs last week: </Text>
              {stats.thisWeek > stats.lastWeek ? (
                <Text className="text-emerald-600 font-bold">
                  ↑ {stats.thisWeek - stats.lastWeek} more
                </Text>
              ) : stats.thisWeek < stats.lastWeek ? (
                <Text className="text-red-500 font-bold">
                  ↓ {stats.lastWeek - stats.thisWeek} less
                </Text>
              ) : (
                <Text className="text-gray-600 font-bold">Same as last week</Text>
              )}
            </View>
          </View>
        </View>
      </View>

      {/* Favorite Workouts */}
      {workouts.length > 0 && (
        <View className="px-6 mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Favorite Workouts</Text>
          <View className="bg-white rounded-2xl shadow-md p-4">
            {getWorkoutTypeStats().map(([type, count], index) => (
              <View
                key={index}
                className={`flex-row justify-between items-center py-3 ${
                  index < getWorkoutTypeStats().length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <Text className="text-gray-700">{type}</Text>
                <View className="flex-row items-center">
                  <View className="bg-indigo-100 rounded-full px-3 py-1">
                    <Text className="text-indigo-600 font-bold">{count}</Text>
                  </View>
                </View>
              </View>
            ))}
            {workouts.length === 0 && (
              <Text className="text-gray-500 text-center py-4">
                Start working out to see your favorites!
              </Text>
            )}
          </View>
        </View>
      )}

      {/* Achievements */}
      <View className="px-6 mb-8">
        <Text className="text-lg font-bold text-gray-800 mb-3">Achievements</Text>
        <View className="flex-row flex-wrap">
          {achievements.map((achievement, index) => (
            <View key={index} className="w-1/2 p-1">
              <View
                className={`rounded-2xl p-4 items-center ${
                  achievement.unlocked ? 'bg-white shadow-md' : 'bg-gray-100'
                }`}
              >
                <Text className={`text-3xl mb-2 ${!achievement.unlocked && 'opacity-30'}`}>
                  {achievement.emoji}
                </Text>
                <Text
                  className={`font-bold text-center text-sm ${
                    achievement.unlocked ? 'text-gray-800' : 'text-gray-400'
                  }`}
                >
                  {achievement.title}
                </Text>
                <Text
                  className={`text-xs text-center mt-1 ${
                    achievement.unlocked ? 'text-gray-500' : 'text-gray-400'
                  }`}
                >
                  {achievement.description}
                </Text>
                {achievement.unlocked && (
                  <View className="bg-emerald-100 rounded-full px-2 py-1 mt-2">
                    <Text className="text-emerald-600 text-xs font-bold">✓ Unlocked</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Footer */}
      <View className="px-6 pb-8 items-center">
        <Text className="text-gray-400 text-sm">Keep pushing! 💪</Text>
      </View>
    </ScrollView>
  );
}