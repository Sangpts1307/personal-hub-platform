import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class ApiClient {
  static String get baseUrl {
    const defined = String.fromEnvironment('API_URL');
    if (defined.isNotEmpty) return defined;
    if (!kIsWeb && defaultTargetPlatform == TargetPlatform.android) {
      return 'http://10.0.2.2:8080/api';
    }
    return 'http://localhost:8080/api';
  }

  static Future<dynamic> get(String path) => _request('GET', path);

  static Future<dynamic> post(String path, Map<String, dynamic> body) =>
      _request('POST', path, body: body);

  static Future<dynamic> patch(String path, [Map<String, dynamic>? body]) =>
      _request('PATCH', path, body: body);

  static Future<dynamic> delete(String path) => _request('DELETE', path);

  static Future<dynamic> _request(
    String method,
    String path, {
    Map<String, dynamic>? body,
  }) async {
    final uri = Uri.parse('$baseUrl$path');
    final headers = {'Content-Type': 'application/json'};
    final encoded = body != null ? jsonEncode(body) : null;

    final http.Response res;
    switch (method) {
      case 'POST':
        res = await http.post(uri, headers: headers, body: encoded);
      case 'PATCH':
        res = await http.patch(uri, headers: headers, body: encoded);
      case 'DELETE':
        res = await http.delete(uri, headers: headers);
      default:
        res = await http.get(uri, headers: headers);
    }

    final payload = res.body.isNotEmpty ? jsonDecode(res.body) : null;
    if (res.statusCode < 200 ||
        res.statusCode >= 300 ||
        (payload is Map && payload['success'] == false)) {
      final msg = payload is Map && payload['message'] != null
          ? payload['message'].toString()
          : 'Request failed (${res.statusCode})';
      throw Exception(msg);
    }
    if (payload is Map && payload.containsKey('data')) {
      return payload['data'];
    }
    return payload;
  }
}
