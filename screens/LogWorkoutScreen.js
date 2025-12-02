// screens/LogWorkoutScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LogWorkoutScreen({ navigation }) {
  const [workoutType, setWorkoutType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [notes, setNotes] = useState('');

  const workoutTypes = [
    '🏃‍♂️ Running',
    '🚴‍♂️ Cycling',
    '🏋️‍♂️ Weight Training',
    '🧘‍♀️ Yoga',
    '🏊‍♂️ Swimming',
    '🥊 Boxing',
  ];

  const saveWorkout = async () => {
    if (!workoutType || !duration) {
      Alert.alert('Missing Info', 'Please select a workout type and enter duration');
      return;
    }

    try {
      const newWorkout = {
        type: workoutType,
        duration: parseInt(duration),
        calories: parseInt(calories) || 0,
        notes: notes,
        date: new Date().toISOString(),
      };

      const stored = await AsyncStorage.getItem('workouts');
      const workouts = stored ? JSON.parse(stored) : [];
      workouts.unshift(newWorkout);
      
      await AsyncStorage.setItem('workouts', JSON.stringify(workouts));
      
      Alert.alert('Success! 🎉', 'Workout logged successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save workout');
      console.log('Error saving workout:', error);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6">
        {/* Workout Type Selection */}
        <Text className="text-xl font-bold text-gray-800 mb-3">Select Workout Type</Text>
        <View className="flex-row flex-wrap mb-6">
          {workoutTypes.map((type, index) => (
            <TouchableOpacity
              key={index}
              className={`mr-3 mb-3 px-4 py-3 rounded-xl ${
                workoutType === type ? 'bg-indigo-600' : 'bg-white'
              }`}
              onPress={() => setWorkoutType(type)}
            >
              <Text className={`font-semibold ${
                workoutType === type ? 'text-white' : 'text-gray-700'
              }`}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Duration Input */}
        <Text className="text-xl font-bold text-gray-800 mb-3">Duration (minutes)</Text>
        <TextInput
          className="bg-white rounded-xl p-4 mb-6 text-base"
          placeholder="e.g., 30"
          keyboardType="numeric"
          value={duration}
          onChangeText={setDuration}
        />

        {/* Calories Input */}
        <Text className="text-xl font-bold text-gray-800 mb-3">Calories Burned (optional)</Text>
        <TextInput
          className="bg-white rounded-xl p-4 mb-6 text-base"
          placeholder="e.g., 250"
          keyboardType="numeric"
          value={calories}
          onChangeText={setCalories}
        />

        {/* Notes Input */}
        <Text className="text-xl font-bold text-gray-800 mb-3">Notes (optional)</Text>
        <TextInput
          className="bg-white rounded-xl p-4 mb-6 text-base"
          placeholder="How did it feel? Any PRs?"
          multiline={true}
          numberOfLines={4}
          value={notes}
          onChangeText={setNotes}
          style={{ textAlignVertical: 'top' }}
        />

        {/* Save Button */}
        <TouchableOpacity 
          className="bg-indigo-600 rounded-xl py-4 items-center shadow-lg mb-4"
          onPress={saveWorkout}
        >
          <Text className="text-white text-lg font-bold">💪 Save Workout</Text>
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity 
          className="bg-gray-200 rounded-xl py-4 items-center"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-gray-700 text-base font-semibold">Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}