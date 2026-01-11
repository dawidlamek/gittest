cat > Footer.js <<'EOF'
import React from 'react';
import { View, Text } from 'react-native';

export default function Footer() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 14 }}>My App Footer</Text>
    </View>
  );
}
EOF
