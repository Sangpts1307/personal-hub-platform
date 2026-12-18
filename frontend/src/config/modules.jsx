import { Wallet, BookOpen, CalendarDays, ShieldCheck } from 'lucide-react';
import FinancePage from '../modules/finance/FinancePage';
import StudyPage from '../modules/study/StudyPage';
import SchedulePage from '../modules/schedule/SchedulePage';
import SystemPage from '../modules/system/SystemPage';

export const APP_CATEGORIES = [
  { key: 'all', label: 'Tất cả ứng dụng' },
  { key: 'finance', label: 'Tài chính' },
  { key: 'productivity', label: 'Học tập & Ghi chú' },
  { key: 'system', label: 'Hệ thống' },
];

/**
 * App Registry:
 * Muốn thêm app mới (vd: Habit, Workout, AI Assistant):
 * 1. Tạo page trong `src/modules/<ten>/<Ten>Page.jsx`
 * 2. Thêm 1 object vào mảng `APPS` bên dưới — Launcher & Router tự động cập nhật.
 */
export const APPS = [
  {
    key: 'finance',
    path: '/finance',
    name: 'Tài chính cá nhân',
    description: 'Theo dõi thu chi, số dư & sự kiện Kafka',
    category: 'finance',
    icon: Wallet,
    iconBg: 'bg-emerald-500',
    component: FinancePage,
  },
  {
    key: 'study',
    path: '/study',
    name: 'Học tập',
    description: 'Quản lý chủ đề, lộ trình & ghi chú kiến thức',
    category: 'productivity',
    icon: BookOpen,
    iconBg: 'bg-sky-500',
    component: StudyPage,
  },
  {
    key: 'schedule',
    path: '/schedule',
    name: 'Note lịch',
    description: 'Ghi chú công việc theo ngày & khung giờ',
    category: 'productivity',
    icon: CalendarDays,
    iconBg: 'bg-violet-500',
    component: SchedulePage,
  },
  {
    key: 'system',
    path: '/system',
    name: 'Phân hệ Hệ thống',
    description: 'Trạng thái Java Spring, OracleDB, Kafka & Go',
    category: 'system',
    icon: ShieldCheck,
    iconBg: 'bg-slate-600',
    component: SystemPage,
  },
];
