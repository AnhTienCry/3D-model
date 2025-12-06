// src/constants/data.ts

// --- Định nghĩa kiểu dữ liệu (Types) ---
export interface SidebarItem {
  id: string;
  label: string;
  icon: string; // Tên icon dưới dạng string để map
  path: string;
  active: boolean;
}

export interface HealthStat {
  id: string;
  title: string;
  value: number;
  subValue?: number | string;
  unit: string;
  status: string;
  theme: {
    text: string; // Class name Tailwind
    bg: string;   // Class name Tailwind
    chartColor: string; // Mã Hex cho biểu đồ
  };
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  aerobics: number;
  yoga: number;
  meditation: number;
}

export interface BodyStat {
  label: string;
  value: number;
  trend: 'up' | 'down';
}

export interface UserProfile {
  bmi: {
    height: number;
    weight: number;
    score: number;
    status: string;
  };
  bodyMeasurements: {
    lastChecked: string;
    image: string;
    stats: BodyStat[];
  };
}

// --- Dữ liệu giả lập ---

export const SIDEBAR_MENU: SidebarItem[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutGrid', path: '/', active: true },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar', path: '/calendar', active: false },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', path: '/messages', active: false },
  { id: 'history', label: 'History', icon: 'History', path: '/history', active: false },
  { id: 'settings', label: 'Settings', icon: 'Settings', path: '/settings', active: false },
];

export const HEALTH_STATS: HealthStat[] = [
  {
    id: 'sugar',
    title: 'Blood Sugar',
    value: 80,
    unit: 'mg / dL',
    status: 'Normal',
    theme: {
      text: 'text-sugar-text',
      bg: 'bg-sugar-bg',
      chartColor: '#F3A53F' 
    },
    icon: 'Droplet'
  },
  {
    id: 'heart',
    title: 'Heart Rate',
    value: 98,
    unit: 'bpm',
    status: 'Normal',
    theme: {
      text: 'text-heart-text',
      bg: 'bg-heart-bg',
      chartColor: '#E95D5C'
    },
    icon: 'Heart'
  },
  {
    id: 'blood',
    title: 'Blood Pressure',
    value: 102,
    subValue: '/ 72',
    unit: 'mmhg',
    status: 'Normal',
    theme: {
      text: 'text-blood-text',
      bg: 'bg-blood-bg',
      chartColor: '#478F96'
    },
    icon: 'Activity'
  },
];

export const ACTIVITY_DATA: ChartDataPoint[] = [
  { name: 'Jan 1', aerobics: 30, yoga: 45, meditation: 20 },
  { name: 'Jan 2', aerobics: 40, yoga: 35, meditation: 25 },
  { name: 'Jan 3', aerobics: 25, yoga: 55, meditation: 30 },
  { name: 'Jan 4', aerobics: 45, yoga: 40, meditation: 40 },
  { name: 'Jan 5', aerobics: 35, yoga: 30, meditation: 35 },
  { name: 'Jan 6', aerobics: 55, yoga: 45, meditation: 25 },
  { name: 'Jan 7', aerobics: 40, yoga: 35, meditation: 45 },
];

export const USER_PROFILE: UserProfile = {
  bmi: {
    height: 170,
    weight: 72,
    score: 24.9,
    status: "You're Healthy",
  },
  bodyMeasurements: {
    lastChecked: '2 Days Ago',
    image: '/assets/body-model.png', 
    stats: [
      { label: 'Chest (in)', value: 44.5, trend: 'up' },
      { label: 'Waist (in)', value: 34.0, trend: 'down' },
      { label: 'Hip (in)', value: 42.5, trend: 'down' },
    ]
  }
};