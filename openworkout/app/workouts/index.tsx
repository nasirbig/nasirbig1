import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useWorkoutStore } from '../../src/store/workoutStore';

export default function WorkoutsScreen() {
  const currentSession = useWorkoutStore(s => s.currentSession);
  const startSession = useWorkoutStore(s => s.startSession);
  const finishSession = useWorkoutStore(s => s.finishSession);

  return (
    <View style={{ flex: 1, padding: 16, gap: 16 }}>
      <Text variant="headlineSmall">Start / Resume Workout</Text>
      {!currentSession ? (
        <Button mode="contained" onPress={() => startSession(null)}>Start Workout</Button>
      ) : (
        <>
          <Text>Session started at: {currentSession.startedAt}</Text>
          <Button mode="contained" onPress={() => finishSession()}>Finish Session</Button>
        </>
      )}
    </View>
  );
}