import 'package:flutter/material.dart';
import 'modules/launcher/app_launcher_page.dart';

void main() {
  runApp(const PersonalHubApp());
}

class PersonalHubApp extends StatelessWidget {
  const PersonalHubApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Personal Hub',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorSchemeSeed: const Color(0xFF0F766E),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      home: const AppLauncherPage(),
    );
  }
}
