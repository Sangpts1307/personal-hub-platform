import 'package:flutter/material.dart';
import '../../core/api_client.dart';

class SystemPage extends StatefulWidget {
  const SystemPage({super.key});

  @override
  State<SystemPage> createState() => _SystemPageState();
}

class _SystemPageState extends State<SystemPage> {
  Map<String, dynamic>? _status;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final data = await ApiClient.get('/system/status');
      if (!mounted) return;
      setState(() {
        _status = Map<String, dynamic>.from(data as Map);
        _error = null;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Phân hệ Hệ thống')),
      body: RefreshIndicator(
        onRefresh: _load,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Card(
              child: ListTile(
                title: const Text('Backend API URL'),
                subtitle: Text(ApiClient.baseUrl),
              ),
            ),
            if (_error != null)
              Card(
                color: Colors.amber.shade50,
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text('Chưa kết nối được Backend: $_error'),
                ),
              ),
            if (_status != null) ...[
              Card(
                child: ListTile(
                  title: const Text('Service'),
                  subtitle: Text(
                    '${_status!['service']} (Java ${_status!['javaVersion']})',
                  ),
                ),
              ),
              Card(
                child: ListTile(
                  title: const Text('Active DB Profile'),
                  subtitle: Text('${_status!['profile']}'),
                ),
              ),
              Card(
                child: ListTile(
                  title: const Text('Kafka Producer'),
                  subtitle: Text(
                    _status!['kafkaEnabled'] == true
                        ? 'ENABLED (localhost:9092)'
                        : 'DISABLED (Local mode)',
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
