// Тип для отдельного события
export interface TimelineEvent {
  year: number;
  description: string;
}

// Дженерик для категории событий
export interface TimelineCategory<T extends TimelineEvent = TimelineEvent> {
  category: string;
  events: T[];
}

// Тип для всего массива данных
export type TimelineData<T extends TimelineEvent = TimelineEvent> = TimelineCategory<T>[];

// Пример использования:
// import timelineData from "@/data/timelineData";
// const data: TimelineData = timelineData;