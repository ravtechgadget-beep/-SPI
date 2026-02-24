
export interface Topic {
  id: string;
  title: string;
  content: string;
  visualId: string;
  takeaways?: string[];
  examTip?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizData {
  [moduleId: string]: Question[];
}

export type CourseContent = Module[];
