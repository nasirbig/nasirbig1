import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { DATABASE_NAME } from '../db/migrations';

function getDatabaseFilePath(): string {
  return `${FileSystem.documentDirectory}SQLite/${DATABASE_NAME}`;
}

export async function exportDatabase(): Promise<string> {
  const path = getDatabaseFilePath();
  const exists = await FileSystem.getInfoAsync(path);
  if (!exists.exists) {
    throw new Error('Database file not found');
  }
  if (Sharing.isAvailableAsync && (await Sharing.isAvailableAsync())) {
    await Sharing.shareAsync(path);
  }
  return path;
}

export async function exportJsonDump(json: unknown): Promise<string> {
  const fileName = `openworkout-backup-${Date.now()}.json`;
  const path = `${FileSystem.documentDirectory}${fileName}`;
  await FileSystem.writeAsStringAsync(path, JSON.stringify(json, null, 2));
  if (Sharing.isAvailableAsync && (await Sharing.isAvailableAsync())) {
    await Sharing.shareAsync(path);
  }
  return path;
}

export async function importDatabaseFromPicker(): Promise<void> {
  const res = await DocumentPicker.getDocumentAsync({ type: '*/*', multiple: false });
  if (res.canceled || !res.assets?.length) return;
  const uri = res.assets[0].uri;
  const dest = getDatabaseFilePath();

  const dir = `${FileSystem.documentDirectory}SQLite`;
  const dirInfo = await FileSystem.getInfoAsync(dir);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
  await FileSystem.copyAsync({ from: uri, to: dest });
}