import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { CommonModule, JsonPipe, TitleCasePipe } from "@angular/common";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { BiciService } from "../../services/bici.service";
import { Bici, Material } from "../../interfaces/bici.interface";

@Component({
  selector: "app-bici-create",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TitleCasePipe, JsonPipe],
  templateUrl: "./bici-create.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BiciCreate {
  private fb = inject(FormBuilder);
  private biciService = inject(BiciService);
  private router = inject(Router);

  materiales = Object.values(Material);
  isSubmitting = false;

  // Form reactivo (como tu ejemplo)
  biciForm = this.fb.group({
    marca: ["", [Validators.required, Validators.minLength(2)]],
    modelo: ["", [Validators.required, Validators.minLength(2)]],
    color: ["", [Validators.required, Validators.minLength(2)]],
    material: [Material.ALUMINIO, [Validators.required]],
    detalles: ["", [Validators.minLength(3)]],
  });

  onSubmit(): void {
    if (this.biciForm.invalid) {
      this.biciForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    this.biciService.createBici(this.biciForm.value as Bici).subscribe({
      next: () => this.router.navigate(["/bicis"]),
      error: (e) => {
        console.error("Error creando bici:", e);
        this.isSubmitting = false;
        alert("No se pudo crear la bicicleta");
      },
    });
  }

  onCancel(): void {
    this.router.navigate(["/bicis"]);
  }

  // Helpers de validación (mismo estilo que tu ejemplo)
  isFieldInvalid(field: string): boolean {
    const c = this.biciForm.get(field);
    return !!(c && c.invalid && (c.touched || c.dirty));
  }

  getErrorMessage(field: string): string {
    const c = this.biciForm.get(field);
    if (!c) return "";
    if (c.hasError("required")) return `${field} es requerido`;
    if (c.hasError("minlength")) {
      const req = c.getError("minlength")?.requiredLength;
      return `${field} debe tener al menos ${req} caracteres`;
    }
    return "";
  }
}
