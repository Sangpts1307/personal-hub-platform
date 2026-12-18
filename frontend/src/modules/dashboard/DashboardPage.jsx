import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, BookOpen, CalendarDays, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';

const formatVND = (val) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);

export default function DashboardPage() {
  const [stats, setStats] = useState({
    balance: 0,
    pendingStudy: 0,
    totalNotes: 0,
  });
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/finance'), api.get('/study'), api.get('/schedule')])
      .then(([finance, study, schedule]) => {
        setStats({
          balance: finance.balance ?? 0,
          pendingStudy: Array.isArray(study) ? study.filter((s) => !s.completed).length : 0,
          totalNotes: Array.isArray(schedule) ? schedule.length : 0,
        });
      })
      .catch((err) => setError(err.message));
  }, []);

  const cards = [
    {
      title: 'Số dư tài chính',
      value: formatVND(stats.balance),
      to: '/finance',
      icon: Wallet,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      title: 'Chủ đề đang học',
      value: `${stats.pendingStudy} mục`,
      to: '/study',
      icon: BookOpen,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      title: 'Ghi chú lịch trình',
      value: `${stats.totalNotes} note`,
      to: '/schedule',
      icon: CalendarDays,
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Tổng quan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Không gian làm việc cá nhân — mỗi tính năng là một module độc lập.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Chưa kết nối được Backend Java (<code>localhost:8080</code>): {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-2.5 ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-600" />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">{card.title}</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{card.value}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
