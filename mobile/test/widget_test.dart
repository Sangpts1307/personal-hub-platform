import 'package:flutter_test/flutter_test.dart';
import 'package:personal_hub/main.dart';

void main() {
  testWidgets('Personal Hub launcher renders app cards', (tester) async {
    await tester.pumpWidget(const PersonalHubApp());
    expect(find.text('PERSONAL HUB'), findsOneWidget);
    expect(find.text('Tài chính cá nhân'), findsOneWidget);
    expect(find.text('Học tập'), findsOneWidget);
    expect(find.text('Note lịch'), findsOneWidget);
  });
}
