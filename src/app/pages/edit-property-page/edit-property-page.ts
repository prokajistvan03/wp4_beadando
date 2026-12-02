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
  protected readonly errorMessage = signal<string | null>(null);

  public ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');

    if (!id) {
      this.errorMessage.set('Hiányzik a szálláshely azonosítója a szerkesztéshez.');
      return;
    }

    this.loadProperty(id);
  }

  private loadProperty(id: string): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.propertiesService.getPropertyById(id).subscribe({
      next: (prop) => {
        if (!prop || !prop.id || !prop.name) {
          this.errorMessage.set('A szálláshely adatai hiányosak vagy érvénytelenek.');
        } else {
          this.property.set(prop);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('A szálláshely nem tölthető be (lehet, hogy nem létezik vagy hálózati hiba történt).');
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
      error: (err) => {
        console.error('Hiba a mentés során:', err);
        this.errorMessage.set('Hiba történt a szálláshely mentése közben.');
      },
    });
  }

  protected backToList(): void {
    this.router.navigateByUrl('/dashboard');
  }
  /*
  private readonly propertiesService = inject(PropertiesService);
  protected isLoadingProperty = false;
  protected selectedProperty = input.required<Properties>();;

  public properties: Properties[] = [];

  private readonly cdr = inject(ChangeDetectorRef);

  public updateProperty(prop: Properties): void {
    this.propertiesService.updateProperty(prop).subscribe({
      next: () => {

        this.propertiesService.getAllProperties().subscribe({
          next: (props) => {
            this.properties = props;
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error('Hiba a lista frissítésekor:', err);
            this.cdr.markForCheck();
          }
        });
      },
      error: (err) => {
        console.error('Hiba a mentés során:', err);
        this.cdr.markForCheck();
      }
    });
  }
    */
}
