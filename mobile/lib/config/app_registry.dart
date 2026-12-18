import 'package:flutter/material.dart';
import '../modules/finance/finance_page.dart';
import '../modules/study/study_page.dart';
import '../modules/schedule/schedule_page.dart';
import '../modules/system/system_page.dart';

class AppCategory {
  final String key;
  final String label;
  const AppCategory({required this.key, required this.label});
}

class AppModule {
  final String key;
  final String name;
  final String description;
  final String category;
  final IconData icon;
  final Color iconBg;
  final WidgetBuilder builder;

  const AppModule({
    required this.key,
    required this.name,
    required this.description,
    required this.category,
    required this.icon,
    required this.iconBg,
    required this.builder,
  });
}

const appCategories = [
  AppCategory(key: 'all', label: 'Tất cả ứng dụng'),
  AppCategory(key: 'finance', label: 'Tài chính'),
  AppCategory(key: 'productivity', label: 'Học tập & Ghi chú'),
  AppCategory(key: 'system', label: 'Hệ thống'),
];

/// App Registry:
/// Muốn thêm app mobile mới:
/// 1. Tạo screen trong `lib/modules/<ten>/<ten>_page.dart`
/// 2. Thêm 1 `AppModule` vào danh sách bên dưới.
final appModules = [
  AppModule(
    key: 'finance',
    name: 'Tài chính cá nhân',
    description: 'Theo dõi thu chi, số dư & sự kiện Kafka',
    category: 'finance',
    icon: Icons.account_balance_wallet_rounded,
    iconBg: const Color(0xFF10B981),
    builder: (_) => const FinancePage(),
  ),
  AppModule(
    key: 'study',
    name: 'Học tập',
    description: 'Quản lý chủ đề & ghi chú kiến thức',
    category: 'productivity',
    icon: Icons.menu_book_rounded,
    iconBg: const Color(0xFF0EA5E9),
    builder: (_) => const StudyPage(),
  ),
  AppModule(
    key: 'schedule',
    name: 'Note lịch',
    description: 'Ghi chú công việc theo ngày & giờ',
    category: 'productivity',
    icon: Icons.calendar_month_rounded,
    iconBg: const Color(0xFF8B5CF6),
    builder: (_) => const SchedulePage(),
  ),
  AppModule(
    key: 'system',
    name: 'Phân hệ Hệ thống',
    description: 'Trạng thái Java, OracleDB, Kafka & Go',
    category: 'system',
    icon: Icons.verified_user_rounded,
    iconBg: const Color(0xFF475569),
    builder: (_) => const SystemPage(),
  ),
];
