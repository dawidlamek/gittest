cat > footer.dart <<'EOF'
import 'package:flutter/material.dart';

class Footer extends StatelessWidget {
  const Footer({super.key});

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.all(16.0),
      child: Text('My App Footer', style: TextStyle(fontSize: 14)),
    );
  }
}
EOF
