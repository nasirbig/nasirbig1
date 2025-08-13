# OpenWorkout

A privacy-first, local-only workout tracker built with Expo, React Native, and TypeScript.

## Tech Stack
- Expo (managed) + React Native + TypeScript
- Routing: expo-router
- UI: react-native-paper (Material 3)
- State: zustand
- DB: expo-sqlite with typed repositories and migrations
- Charts: victory-native
- Forms: react-hook-form + zod
- i18n: react-i18next
- Background/UX: expo-keep-awake, expo-haptics, expo-notifications
- Files/Export: expo-file-system, expo-sharing, expo-document-picker
- Testing: Jest + React Native Testing Library

## Run
- npm install
- npm run start

## Tabs
- Workouts, History, Progress, Plan, Settings

## Database Schema (SQLite)
- exercises(id, name, type, muscles JSON, equipment JSON, metrics JSON, tags JSON, createdAt, updatedAt, archived)
- workout_templates(id, name, blocks JSON, createdAt, updatedAt, tags JSON)
- workout_sessions(id, templateId, startedAt, finishedAt, notes)
- set_entries(id, sessionId, exerciseId, target JSON, actual JSON, warmup, notes, order)
- body_metrics(id, date, bodyweightKg, bodyFatPct, measurements JSON)
- goals(id, kind, exerciseId, target, unit, targetDate, achievedAt)

## Privacy
- No cloud sync, no analytics, no trackers
- Manual backup/export/import only

## Repositories
Located in `src/repositories/` with typed CRUD and search.

## Migrations
Defined in `src/db/migrations.ts` and executed on app start.