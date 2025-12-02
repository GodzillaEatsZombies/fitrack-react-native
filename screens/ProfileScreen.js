// screens/ProfileScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([]);
  const [weeklyGoal, setWeeklyGoal] = useState(4);

  useEffect(() => {
    loadWorkouts();
    loadSettings();
  }, []);

  const loadWorkouts = async () => {
    try {
      const stored = await AsyncStorage.getItem('workouts');
      if (stored) {
        setWorkouts(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Error loading workouts:', error);
    }
  };

  const loadSettings = async () => {
    try {
      const goal = await AsyncStorage.getItem('weeklyGoal');
      if (goal) {
        setWeeklyGoal(parseInt(goal));
      }
    } catch (error) {
      console.log('Error loading settings:', error);
    }
  };

  const clearAllData = () => {
    Alert.alert(
      'Clear All Data?',
      'This will delete all your workouts. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('workouts');
              setWorkouts([]);
              Alert.alert('Success', 'All workouts deleted');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete workouts');
            }
          }
        }
      ]
    );
  };

  const updateWeeklyGoal = async (newGoal) => {
    try {
      await AsyncStorage.setItem('weeklyGoal', newGoal.toString());
      setWeeklyGoal(newGoal);
    } catch (error) {
      console.log('Error saving goal:', error);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      {/* Profile Header */}
      <View className="bg-gradient-to-br from-indigo-500 to-purple-600 px-6 pt-8 pb-12">
        <View className="items-center">
          <View className="bg-white rounded-full w-24 h-24 items-center justify-center mb-4">
            <Text className="text-5xl">💪</Text>
          </View>
          <Text className="text-indigo-500 text-2xl font-bold mb-1">Fitness Enthusiast</Text>
          <Text className="text-indigo-400 text-base opacity-90">{workouts.length} Total Workouts</Text>
        </View>
      </View>

      {/* Weekly Goal Section */}
      <View className="px-6 -mt-6 mb-6">
        <View className="bg-white rounded-2xl shadow-lg p-6">
          <Text className="text-lg font-bold text-gray-800 mb-4">Weekly Goal</Text>
          <Text className="text-gray-600 mb-4">Workouts per week: {weeklyGoal}</Text>
          <View className="flex-row justify-between">
            {[3, 4, 5, 6, 7].map((goal) => (
              <TouchableOpacity
                key={goal}
                className={`px-4 py-2 rounded-lg ${
                  weeklyGoal === goal ? 'bg-indigo-600' : 'bg-gray-100'
                }`}
                onPress={() => updateWeeklyGoal(goal)}
              >
                <Text className={`font-semibold ${
                  weeklyGoal === goal ? 'text-white' : 'text-gray-700'
                }`}>
                  {goal}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* All Workouts */}
      <View className="px-6 mb-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">All Workouts</Text>
        
        {workouts.length === 0 ? (
          <View className="bg-white rounded-xl p-8 items-center">
            <Text className="text-6xl mb-3">📊</Text>
            <Text className="text-gray-700 text-center text-base">
              Your workout history will appear here
            </Text>
          </View>
        ) : (
          workouts.map((workout, index) => (
            <View key={index} className="bg-white rounded-xl p-4 mb-3 shadow-sm">
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="text-lg font-bold text-gray-800">{workout.type}</Text>
                  <Text className="text-gray-500 text-sm">{workout.duration} minutes</Text>
                </View>
                <View className="items-end">
                  <Text className="text-indigo-600 font-bold">{workout.calories || 0} cal</Text>
                  <Text className="text-gray-400 text-xs">
                    {new Date(workout.date).toLocaleDateString()}
                  </Text>
                </View>
              </View>
              {workout.notes && (
                <Text className="text-gray-600 text-sm mt-2">{workout.notes}</Text>
              )}
            </View>
          ))
        )}
      </View>

      {/* Settings */}
      <View className="px-6 mb-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">Settings</Text>
        
        <TouchableOpacity 
          className="bg-white rounded-xl p-4 mb-3 flex-row justify-between items-center"
        >
          <Text className="text-gray-800 text-base">🔔 Notifications</Text>
          <Text className="text-gray-400">Coming Soon</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-white rounded-xl p-4 mb-3 flex-row justify-between items-center"
        >
          <Text className="text-gray-800 text-base">🌙 Dark Mode</Text>
          <Text className="text-gray-400">Coming Soon</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-red-50 rounded-xl p-4 mb-3"
          onPress={clearAllData}
        >
          <Text className="text-red-600 text-base font-semibold">🗑️ Clear All Data</Text>
        </TouchableOpacity>
      </View>

      {/* App Info */}
      <View className="px-6 pb-8 items-center">
        <Text className="text-gray-400 text-sm">FitTrack v1.0</Text>
        <Text className="text-gray-400 text-xs mt-1">Made with ❤️ by Raymond</Text>
      </View>
    </ScrollView>
  );
}