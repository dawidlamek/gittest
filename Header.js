cat > Header.js <<'EOF'
import React from 'react';
import { View, Text } from 'react-native';

export default function Header() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '600' }}>My App Header</Text>
    </View>
  );
}
EOF
