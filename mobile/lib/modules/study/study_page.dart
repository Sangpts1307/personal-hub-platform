import 'package:flutter/material.dart';
import '../../core/api_client.dart';

class StudyPage extends StatefulWidget {
  const StudyPage({super.key});

  @override
  State<StudyPage> createState() => _StudyPageState();
}

class _StudyPageState extends State<StudyPage> {
  final _titleCtrl = TextEditingController();
  final _subjectCtrl = TextEditingController();
  List<dynamic> _topics = [];
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final data = await ApiClient.get('/study');
      if (!mounted) return;
      setState(() {
        _topics = List<dynamic>.from(data ?? []);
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
      await ApiClient.post('/study', {
        'title': title,
        'subject': _subjectCtrl.text.trim(),
      });
      _titleCtrl.clear();
      _subjectCtrl.clear();
      await _load();
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  Future<void> _toggle(int id) async {
    try {
      await ApiClient.patch('/study/$id/toggle');
      await _load();
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  Future<void> _delete(int id) async {
    try {
      await ApiClient.delete('/study/$id');
      await _load();
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  @override
  void dispose() {
    _titleCtrl.dispose();
    _subjectCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Học tập')),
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
                        labelText: 'Chủ đề (vd: Spring Kafka)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _subjectCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Môn / Lĩnh vực (vd: Java)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton.icon(
                        onPressed: _create,
                        icon: const Icon(Icons.add),
                        label: const Text('Thêm chủ đề'),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),
            if (_topics.isEmpty)
              const Padding(
                padding: EdgeInsets.all(24),
                child: Center(child: Text('Chưa có chủ đề học tập nào.')),
              )
            else
              ..._topics.map((topic) {
                final completed = topic['completed'] == true;
                return Card(
                  child: ListTile(
                    leading: Checkbox(
                      value: completed,
                      onChanged: (_) => _toggle(topic['id'] as int),
                    ),
                    title: Text(
                      topic['title'] ?? '',
                      style: TextStyle(
                        decoration:
                            completed ? TextDecoration.lineThrough : null,
                      ),
                    ),
                    subtitle: (topic['subject'] ?? '').toString().isNotEmpty
                        ? Text(topic['subject'])
                        : null,
                    trailing: IconButton(
                      icon: const Icon(Icons.delete_outline),
                      onPressed: () => _delete(topic['id'] as int),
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
