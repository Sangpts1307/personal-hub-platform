import 'package:flutter/material.dart';
import '../../config/app_registry.dart';

class AppLauncherPage extends StatefulWidget {
  const AppLauncherPage({super.key});

  @override
  State<AppLauncherPage> createState() => _AppLauncherPageState();
}

class _AppLauncherPageState extends State<AppLauncherPage> {
  String _selectedCategory = 'all';
  String _query = '';

  List<AppModule> get _filteredApps {
    final q = _query.trim().toLowerCase();
    return appModules.where((app) {
      final matchCat =
          _selectedCategory == 'all' || app.category == _selectedCategory;
      final matchQuery = q.isEmpty ||
          app.name.toLowerCase().contains(q) ||
          app.description.toLowerCase().contains(q);
      return matchCat && matchQuery;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final apps = _filteredApps;

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [
              Color(0xFF020617),
              Color(0xFF042F2E),
              Color(0xFF0F172A),
            ],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'PERSONAL HUB',
                  style: TextStyle(
                    color: Color(0xFF5EEAD4),
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 1.2,
                  ),
                ),
                const SizedBox(height: 4),
                const Text(
                  'Nhấn vào bất kỳ ứng dụng nào để bắt đầu làm việc ngay.',
                  style: TextStyle(color: Color(0xFF94A3B8), fontSize: 12),
                ),
                const SizedBox(height: 16),

                // Search bar
                TextField(
                  onChanged: (v) => setState(() => _query = v),
                  style: const TextStyle(color: Colors.white, fontSize: 14),
                  decoration: InputDecoration(
                    hintText: 'Tìm kiếm ứng dụng nhanh...',
                    hintStyle: const TextStyle(color: Color(0xFF94A3B8)),
                    prefixIcon:
                        const Icon(Icons.search, color: Color(0xFF94A3B8)),
                    filled: true,
                    fillColor: Colors.white.withValues(alpha: 0.07),
                    contentPadding: const EdgeInsets.symmetric(vertical: 12),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(
                        color: Colors.white.withValues(alpha: 0.15),
                      ),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: const BorderSide(color: Color(0xFF2DD4BF)),
                    ),
                  ),
                ),
                const SizedBox(height: 14),

                // Category chips
                SizedBox(
                  height: 36,
                  child: ListView.separated(
                    scrollDirection: Axis.horizontal,
                    itemCount: appCategories.length,
                    separatorBuilder: (_, _) => const SizedBox(width: 8),
                    itemBuilder: (_, idx) {
                      final cat = appCategories[idx];
                      final active = _selectedCategory == cat.key;
                      return ChoiceChip(
                        label: Text(cat.label),
                        selected: active,
                        onSelected: (_) =>
                            setState(() => _selectedCategory = cat.key),
                        backgroundColor: Colors.white.withValues(alpha: 0.06),
                        selectedColor:
                            const Color(0xFF14B8A6).withValues(alpha: 0.25),
                        side: BorderSide(
                          color: active
                              ? const Color(0xFF2DD4BF)
                              : Colors.white.withValues(alpha: 0.12),
                        ),
                        labelStyle: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: active
                              ? const Color(0xFF5EEAD4)
                              : const Color(0xFFCBD5E1),
                        ),
                      );
                    },
                  ),
                ),
                const SizedBox(height: 16),

                // App grid
                Expanded(
                  child: apps.isEmpty
                      ? const Center(
                          child: Text(
                            'Không tìm thấy ứng dụng phù hợp.',
                            style: TextStyle(color: Color(0xFF94A3B8)),
                          ),
                        )
                      : GridView.builder(
                          gridDelegate:
                              const SliverGridDelegateWithMaxCrossAxisExtent(
                            maxCrossAxisExtent: 220,
                            mainAxisSpacing: 12,
                            crossAxisSpacing: 12,
                            childAspectRatio: 0.95,
                          ),
                          itemCount: apps.length,
                          itemBuilder: (context, idx) {
                            final app = apps[idx];
                            return InkWell(
                              borderRadius: BorderRadius.circular(16),
                              onTap: () {
                                Navigator.of(context).push(
                                  MaterialPageRoute(builder: app.builder),
                                );
                              },
                              child: Container(
                                padding: const EdgeInsets.all(16),
                                decoration: BoxDecoration(
                                  color: Colors.white.withValues(alpha: 0.06),
                                  borderRadius: BorderRadius.circular(16),
                                  border: Border.all(
                                    color: Colors.white.withValues(alpha: 0.12),
                                  ),
                                ),
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Container(
                                      width: 52,
                                      height: 52,
                                      decoration: BoxDecoration(
                                        color: app.iconBg,
                                        borderRadius: BorderRadius.circular(14),
                                      ),
                                      child: Icon(
                                        app.icon,
                                        color: Colors.white,
                                        size: 28,
                                      ),
                                    ),
                                    const SizedBox(height: 12),
                                    Text(
                                      app.name,
                                      textAlign: TextAlign.center,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        color: Colors.white,
                                        fontSize: 14,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      app.description,
                                      textAlign: TextAlign.center,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        color: Color(0xFF94A3B8),
                                        fontSize: 11,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            );
                          },
                        ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
