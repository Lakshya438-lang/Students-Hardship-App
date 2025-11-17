
export interface TimeBlock {
  id: string;
  title: string;
  category: 'School' | 'Tuition' | 'Homework' | 'Self-Study' | 'Family Time' | 'Break' | 'Other';
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
}

export interface Goal {
  id: string;
  text: string;
  type: 'short-term' | 'long-term';
  completed: boolean;
  dueDate?: string;
}

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  streak: number;
  lastCompleted: string | null; // YYYY-MM-DD
}

export interface StudyScheduleItem {
    day: string;
    timeSlot: string;
    subject: string;
    topic: string;
    notes: string;
}
