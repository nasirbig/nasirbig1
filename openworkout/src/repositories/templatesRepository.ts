import { SQLiteDatabase } from 'expo-sqlite';
import { WorkoutTemplate } from '../types';
import { openDatabase } from '../db';

const db: SQLiteDatabase = openDatabase();

export const templatesRepository = {
  create: async (tpl: WorkoutTemplate): Promise<void> => {
    await db.runAsync(
      `INSERT INTO workout_templates (id, name, blocks, createdAt, updatedAt, tags) VALUES (?, ?, ?, ?, ?, ?)`,
      [tpl.id, tpl.name, JSON.stringify(tpl.blocks), tpl.createdAt, tpl.updatedAt, JSON.stringify(tpl.tags)]
    );
  },

  list: async (): Promise<WorkoutTemplate[]> => {
    const rows = await db.getAllAsync<any>(`SELECT * FROM workout_templates ORDER BY updatedAt DESC`, []);
    return rows.map((r: any) => ({ id: r.id, name: r.name, blocks: JSON.parse(r.blocks), createdAt: r.createdAt, updatedAt: r.updatedAt, tags: JSON.parse(r.tags) }));
  },

  update: async (tpl: WorkoutTemplate): Promise<void> => {
    await db.runAsync(
      `UPDATE workout_templates SET name = ?, blocks = ?, createdAt = ?, updatedAt = ?, tags = ? WHERE id = ?`,
      [tpl.name, JSON.stringify(tpl.blocks), tpl.createdAt, tpl.updatedAt, JSON.stringify(tpl.tags), tpl.id]
    );
  },

  remove: async (id: string): Promise<void> => {
    await db.runAsync(`DELETE FROM workout_templates WHERE id = ?`, [id]);
  }
};