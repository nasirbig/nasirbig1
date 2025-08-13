export type ISODateString = string;

export type UUID = string;

export type Exercise = {
  id: UUID;
  name: string;
  type: 'strength' | 'cardio' | 'mobility' | 'other';
  muscles: string[];
  equipment?: string[];
  metrics: {
    reps?: boolean;
    weightKg?: boolean;
    timeSec?: boolean;
    distanceM?: boolean;
  };
  tags: string[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
  archived?: boolean;
};

export type WorkoutTemplate = {
  id: UUID;
  name: string;
  blocks: unknown; // JSON structure for template blocks
  createdAt: ISODateString;
  updatedAt: ISODateString;
  tags: string[];
};

export type WorkoutSession = {
  id: UUID;
  templateId?: UUID | null;
  startedAt: ISODateString;
  finishedAt?: ISODateString | null;
  notes?: string | null;
};

export type SetEntry = {
  id: UUID;
  sessionId: UUID;
  exerciseId: UUID;
  target: unknown; // JSON
  actual?: unknown; // JSON
  warmup: boolean;
  notes?: string | null;
  order: number;
};

export type BodyMetrics = {
  id: UUID;
  date: ISODateString;
  bodyweightKg?: number | null;
  bodyFatPct?: number | null;
  measurements?: unknown; // JSON
};

export type Goal = {
  id: UUID;
  kind: string;
  exerciseId?: UUID | null;
  target: string;
  unit?: string | null;
  targetDate?: ISODateString | null;
  achievedAt?: ISODateString | null;
};