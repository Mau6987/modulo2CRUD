import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { BiciService } from "../../services/bici.service";
import { ActivatedRoute, Router } from "@angular/router";
import { Bici, Material } from "../../interfaces/bici.interface";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-bici-by-id",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./bici-by-id.html",
})
export default class BiciById implements OnInit {
  private fb = inject(FormBuilder);
  private biciService = inject(BiciService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public biciForm: FormGroup;
  public materiales = Object.values(Material);
  public isSubmitting = false;
  public isLoading = true;
  public biciId = 0;

  constructor() {
    this.biciForm = this.fb.group({
      id: [0],
      marca: ["", [Validators.required, Validators.minLength(2)]],
      modelo: ["", [Validators.required, Validators.minLength(2)]],
      color: ["", [Validators.required, Validators.minLength(2)]],
      detalles: ["", [Validators.minLength(3)]],
      material: [Material.ALUMINIO, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.biciId = Number(this.route.snapshot.paramMap.get("id"));
    if (this.biciId) {
      this.loadBici();
    } else {
      this.isLoading = false;
      this.router.navigate(["/bicis"]);
    }
  }

  loadBici(): void {
    this.biciService.getBiciById(this.biciId).subscribe({
      next: (bici: Bici) => {
        this.biciForm.patchValue(bici);
        this.isLoading = false;
      },
      error: (error: unknown) => {
        console.error("Error loading bici:", error);
        this.isLoading = false;
        this.router.navigate(["/bicis"]);
      },
    });
  }

  onSubmit(): void {
    if (this.biciForm.valid) {
      this.isSubmitting = true;
      this.biciService.updateBici(this.biciId, this.biciForm.value as Bici).subscribe({
        next: () => this.router.navigate(["/bicis"]),
        error: (error: unknown) => {
          console.error("Error updating bici:", error);
          this.isSubmitting = false;
        },
      });
    } else {
      Object.keys(this.biciForm.controls).forEach(key => {
        this.biciForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(["/bicis"]);
  }

  getErrorMessage(fieldName: string): string {
    const control = this.biciForm.get(fieldName);
    if (control?.hasError("required")) return `${fieldName} es requerido`;
    if (control?.hasError("minlength")) {
      const minLength = control.errors?.["minlength"]?.requiredLength;
      return `${fieldName} debe tener al menos ${minLength} caracteres`;
    }
    return "";
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.biciForm.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
}
