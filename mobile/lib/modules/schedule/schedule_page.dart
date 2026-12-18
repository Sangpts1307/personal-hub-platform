import 'package:flutter/material.dart';
import '../../core/api_client.dart';

class SchedulePage extends StatefulWidget {
  const SchedulePage({super.key});

  @override
  State<SchedulePage> createState() => _SchedulePageState();
}

class _SchedulePageState extends State<SchedulePage> {
  final _titleCtrl = TextEditingController();
  final _timeCtrl = TextEditingController();
  final _contentCtrl = TextEditingController();
  List<dynamic> _notes = [];
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final data = await ApiClient.get('/schedule');
      if (!mounted) return;
      setState(() {
        _notes = List<dynamic>.from(data ?? []);
        _error = null;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  Future<void> _create() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    try {
      await ApiClient.post('/schedule', {
        'title': title,
        'timeSlot': _timeCtrl.text.trim(),
        'content': _contentCtrl.text.trim(),
        'noteDate': DateTime.now().toIso8601String().split('T').first,
      });
      _titleCtrl.clear();
      _timeCtrl.clear();
      _contentCtrl.clear();
      await _load();
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  Future<void> _delete(int id) async {
    try {
      await ApiClient.delete('/schedule/$id');
      await _load();
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  @override
  void dispose() {
    _titleCtrl.dispose();
    _timeCtrl.dispose();
    _contentCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Note lịch')),
      body: RefreshIndicator(
        onRefresh: _load,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            if (_error != null)
              Container(
                margin: const EdgeInsets.only(bottom: 12),
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.red.shade50,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(_error!, style: TextStyle(color: Colors.red.shade800)),
              ),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  children: [
                    TextField(
                      controller: _titleCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Tiêu đề lịch',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _timeCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Khung giờ (vd: 19:30 - 21:00)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _contentCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Nội dung ghi chú',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton.icon(
                        onPressed: _create,
                        icon: const Icon(Icons.add),
                        label: const Text('Lưu note'),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),
            if (_notes.isEmpty)
              const Padding(
                padding: EdgeInsets.all(24),
                child: Center(child: Text('Chưa có ghi chú lịch trình nào.')),
              )
            else
              ..._notes.map((note) {
                final timeSlot = (note['timeSlot'] ?? '').toString();
                final date = (note['noteDate'] ?? '').toString();
                return Card(
                  child: ListTile(
                    title: Text(note['title'] ?? ''),
                    subtitle: Text(
                      [date, if (timeSlot.isNotEmpty) timeSlot, note['content'] ?? '']
                          .where((s) => s.toString().isNotEmpty)
                          .join(' • '),
                    ),
                    trailing: IconButton(
                      icon: const Icon(Icons.delete_outline),
                      onPressed: () => _delete(note['id'] as int),
                    ),
                  ),
                );
              }),
          ],
        ),
      ),
    );
  }
}
