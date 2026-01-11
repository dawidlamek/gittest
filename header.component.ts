cat > header.component.ts <<'EOF'
import { Component } from "@angular/core";

@Component({
  selector: "app-header",
  template: `<Label text="My App Header" class="h2"></Label>`,
})
export class HeaderComponent {}
EOF
