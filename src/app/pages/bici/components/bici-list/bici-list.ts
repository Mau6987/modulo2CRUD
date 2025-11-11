import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core"
import { Router, ActivatedRoute } from "@angular/router"
import type { Observable } from "rxjs"
import type { Bici } from "../../interfaces/bici.interface"
import { AsyncPipe, TitleCasePipe, NgClass } from "@angular/common"
import { BiciService } from "../../services/bici.service"

@Component({
  selector: "app-bici-list",
  standalone: true,
  imports: [AsyncPipe, TitleCasePipe],
  templateUrl: "./bici-list.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BiciList {
  private biciService = inject(BiciService)
  private router = inject(Router)
  private route = inject(ActivatedRoute) // 👈 para navegación relativa

  public bicis$: Observable<Bici[]> = this.biciService.getBicis()
  public isDeleting = signal<number | null>(null)

  onAddBici(): void {
    // /bicis/create-bici relativo al feature root
    this.router.navigate(["create-bici"], { relativeTo: this.route })
  }

  onEditBici(id: number): void {
    // /bicis/:id relativo al feature root
    this.router.navigate([id], { relativeTo: this.route })
  }

  onDeleteBici(id: number): void {
    if (confirm("¿Está seguro que desea eliminar esta bicicleta?")) {
      this.isDeleting.set(id)
      this.biciService.deleteBici(id).subscribe({
        next: () => {
          this.bicis$ = this.biciService.getBicis()
          this.isDeleting.set(null)
        },
        error: (error: unknown) => {
          console.error("Error eliminando bicicleta:", error)
          this.isDeleting.set(null)
          alert("Error al eliminar la bicicleta")
        },
      })
    }
  }
}