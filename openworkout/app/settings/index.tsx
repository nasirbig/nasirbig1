import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { exportDatabase, importDatabaseFromPicker } from '../../src/services/backupService';

export default function SettingsScreen() {
  const onExport = async () => {
    try {
      await exportDatabase();
    } catch (e) {
      console.warn(e);
    }
  };
  const onImport = async () => {
    try {
      await importDatabaseFromPicker();
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 16 }}>
      <Text variant="headlineSmall">Settings</Text>
      <Button mode="outlined" onPress={onExport}>Export Database</Button>
      <Button mode="outlined" onPress={onImport}>Import Database</Button>
    </View>
  );
}