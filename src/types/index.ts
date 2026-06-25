export type Course =
  | 'computer-science'
  | 'engineering'
  | 'business'
  | 'design'
  | 'arts'
  | 'medical'
  | 'other';

export type Budget =
  | 'under-40k'
  | '40k-60k'
  | '60k-80k'
  | '80k-100k'
  | '100k-150k'
  | 'above-150k';

export type OSPreference = 'windows' | 'macos' | 'no-preference';

export type GamingFrequency =
  | 'never'
  | 'casual'
  | 'frequent'
  | 'priority';

export type BatteryImportance =
  | 'not-important'
  | 'somewhat-important'
  | 'very-important'
  | 'critical';

export type PortabilityImportance =
  | 'dont-care'
  | 'somewhat-important'
  | 'very-important';

export type ProgrammingWorkload =
  | 'no'
  | 'some'
  | 'frequent'
  | 'heavy';

export type CreativeWork =
  | 'no'
  | 'photo-editing'
  | 'video-editing'
  | '3d-cad'
  | 'graphic-design';

export type ScreenSize = '13-14' | '15-16' | 'no-preference';

export type RefreshRate = '60hz' | '120hz' | 'no-preference';

export type LaptopLifespan = '3-years' | '4-years' | '5-plus-years';

export type Priority =
  | 'battery'
  | 'performance'
  | 'build-quality'
  | 'gaming'
  | 'portability'
  | 'value';

export type YesNo = 'yes' | 'no';

export type WeightPreference = 'under-1.3kg' | 'under-1.7kg' | 'doesnt-matter';

export interface QuizAnswers {
  course: Course;
  budget: Budget;
  osPreference: OSPreference;
  gaming: GamingFrequency;
  batteryImportance: BatteryImportance;
  portabilityImportance: PortabilityImportance;
  programmingWorkload: ProgrammingWorkload;
  creativeWork: CreativeWork;
  screenSize: ScreenSize;
  refreshRate: RefreshRate;
  laptopLifespan: LaptopLifespan;
  priority: Priority;
  ownsDesktop: YesNo;
  hostelStay: YesNo;
  weightPreference: WeightPreference;
}

export interface Laptop {
  id: string;
  name: string;
  price: number;
  weight: number;
  batteryScore: number;
  performanceScore: number;
  gamingScore: number;
  portabilityScore: number;
  os: 'windows' | 'macos';
  recommendedMajors: Course[];
  pros: string[];
  cons: string[];
  imageUrl: string;
  category: 'ultrabook' | 'performance' | 'premium' | 'gaming' | 'budget';
  screenSize: string;
  refreshRate: number;
  ports: string[];
  ram: string;
  storage: string;
  processor: string;
  gpu: string;
  display: string;
}

export interface ScoredLaptop extends Laptop {
  matchScore: number;
  matchPercentage: number;
}

export interface QuizProgress {
  currentQuestion: number;
  answers: Partial<QuizAnswers>;
  isComplete: boolean;
}