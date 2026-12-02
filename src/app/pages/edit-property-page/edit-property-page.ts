import { Component, inject, OnInit, signal } from '@angular/core';
import { Properties } from '../../models/properties.model';
import { PropertiesService } from '../../services/properties-service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-edit-property-page',
  styleUrl: './edit-property-page.scss',
  templateUrl: './edit-property-page.html',
})
export class EditPropertyPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly propertiesService = inject(PropertiesService);

  protected readonly property = signal<Properties | null>(null);
  protected readonly isLoading = signal<boolean>(false);
  public errorMessage: string | null = null;


  public ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');

    if (!id) {
      this.errorMessage = 'Hiányzik a szálláshely azonosítója a szerkesztéshez.';
      return;
    }

    this.loadProperty(id);
  }

  private loadProperty(id: string): void {
    this.isLoading.set(true);
    this.errorMessage = null;

    this.propertiesService.getPropertyById(id).subscribe({
      next: (prop) => {
        if (!prop || !prop.id || !prop.name) {
          this.errorMessage = 'A szálláshely adatai hiányosak vagy érvénytelenek.';
        } else {
          this.property.set(prop);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage = 'A szálláshely nem tölthető be (lehet, hogy nem létezik vagy hálózati hiba történt).';
        this.isLoading.set(false);
      },
    });
  }

  public onSave(): void {
    const current = this.property();
    if (!current) {
      return;
    }

    this.propertiesService.updateProperty(current).subscribe({
      next: () => this.backToList(),
      error: () => {
        this.errorMessage = 'Hiba történt a szálláshely mentése közben.';
      },
    });
  }

  protected backToList(): void {
    this.router.navigateByUrl('/dashboard');
  }

  public clearError() {
    this.errorMessage = null;
  }
}
