export interface Task1Item {
  text: string;
}

export interface Task2Data {
  situation: string;
  options: string[];
  question: string;
  vietnameseContext: string;
}

export interface Task3Data {
  topic: string;
  vietnameseTopic: string;
}

export interface SpeakingTest {
  id: string;
  title: string;
  task1: Task1Item[];
  task2: Task2Data;
  task3: Task3Data;
}

export type AppStep = 'landing' | 'intro' | 'task1' | 'task2' | 'task3' | 'result';
