import { SQLiteDatabase } from 'expo-sqlite';
import { Exercise } from '../types';
import { openDatabase } from '../db';

const db: SQLiteDatabase = openDatabase();

function rowToExercise(row: any): Exercise {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    muscles: JSON.parse(row.muscles),
    equipment: JSON.parse(row.equipment),
    metrics: JSON.parse(row.metrics),
    tags: JSON.parse(row.tags),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    archived: !!row.archived
  };
}

export const exercisesRepository = {
  create: async (exercise: Exercise): Promise<void> => {
    await db.runAsync(
      `INSERT INTO exercises (id, name, type, muscles, equipment, metrics, tags, createdAt, updatedAt, archived)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        exercise.id,
        exercise.name,
        exercise.type,
        JSON.stringify(exercise.muscles),
        JSON.stringify(exercise.equipment ?? []),
        JSON.stringify(exercise.metrics),
        JSON.stringify(exercise.tags),
        exercise.createdAt,
        exercise.updatedAt,
        exercise.archived ? 1 : 0
      ]
    );
  },

  getById: async (id: string): Promise<Exercise | null> => {
    const row = await db.getFirstAsync<any>(`SELECT * FROM exercises WHERE id = ? LIMIT 1`, [id]);
    return row ? rowToExercise(row) : null;
  },

  search: async (q: { term?: string; includeArchived?: boolean }): Promise<Exercise[]> => {
    const term = q.term?.trim();
    const includeArchived = q.includeArchived ?? false;
    const where: string[] = [];
    const params: any[] = [];
    if (term) {
      where.push('(name LIKE ? OR tags LIKE ?)');
      params.push(`%${term}%`, `%${term}%`);
    }
    if (!includeArchived) {
      where.push('archived = 0');
    }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const rows = await db.getAllAsync<any>(`SELECT * FROM exercises ${whereSql} ORDER BY name ASC`, params);
    return rows.map(rowToExercise);
  },

  update: async (exercise: Exercise): Promise<void> => {
    await db.runAsync(
      `UPDATE exercises SET name = ?, type = ?, muscles = ?, equipment = ?, metrics = ?, tags = ?, createdAt = ?, updatedAt = ?, archived = ?
       WHERE id = ?`,
      [
        exercise.name,
        exercise.type,
        JSON.stringify(exercise.muscles),
        JSON.stringify(exercise.equipment ?? []),
        JSON.stringify(exercise.metrics),
        JSON.stringify(exercise.tags),
        exercise.createdAt,
        exercise.updatedAt,
        exercise.archived ? 1 : 0,
        exercise.id
      ]
    );
  },

  remove: async (id: string): Promise<void> => {
    await db.runAsync(`DELETE FROM exercises WHERE id = ?`, [id]);
  }
};