cat > footer.component.ts <<'EOF'
import { Component } from "@angular/core";

@Component({
  selector: "app-footer",
  template: `<Label text="My App Footer"></Label>`,
})
export class FooterComponent {}
EOF
