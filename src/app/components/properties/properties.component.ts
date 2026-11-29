import { ChangeDetectorRef, inject, Component } from '@angular/core';
import { PropertiesService } from '../../services/properties-service';
import { Properties } from '../../models/properties.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-properties',
  styleUrl: './properties.scss',
  templateUrl: './properties.html',
})
export class PropertiesComponent {
  private readonly propertiesService = inject(PropertiesService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly modalService = inject(NgbModal);

  protected isLoadingProperty = false;
  protected searchTerm = '';
  protected selectedCategory = '';
  protected selectedProperty: Properties | null = null;
  protected newProperty: Properties = this.createEmptyProperty();

  public properties: Properties[] = [];

  public ngOnInit(): void {
    this.propertiesService.getAllProperties().subscribe((props) => {
      this.properties = props;
      this.cdr.markForCheck();
    });
  }

  openModalFunction(content: any, propertyId: string) {
    this.selectedProperty = null;
    this.isLoadingProperty = true;
    this.modalService.open(content);
    this.getPropertyById(propertyId);
  }

  openEmptyModalFunction(content: any) {
    this.newProperty = this.createEmptyProperty();
    this.modalService.open(content);
  }

  closeModalFunction() {
    this.modalService.dismissAll();
    this.selectedProperty = null;
  }

  public saveProperty(prop: Properties): void {
    this.propertiesService.saveProperty(prop).subscribe({
      next: () => {
        this.selectedProperty = null;
        this.modalService.dismissAll();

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

  public updateProperty(prop: Properties): void {
    this.propertiesService.updateProperty(prop).subscribe({
      next: () => {
        this.selectedProperty = null;
        this.modalService.dismissAll();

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

  public deleteProperty(id: string): void {
    this.propertiesService.deleteProperty(id).subscribe({
      next: (res) => {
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
        console.error('Hiba mentés során:', err);
        this.cdr.markForCheck();
      }
    });
  }

  private getPropertyById(id: string): void {
    this.propertiesService.getPropertyById(id).subscribe({
      next: (selected) => {
        this.selectedProperty = selected;
        this.isLoadingProperty = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.log('Nincs ilyen property', err);
        this.isLoadingProperty = false;
        this.cdr.markForCheck();
      }
    });
  }

  protected get filteredProperties(): Properties[] {
    const query = this.searchTerm.trim().toLocaleLowerCase('hu');
    const category = this.selectedCategory;

    return this.properties.filter((property) => {
      let matchesName = true;
      let matchesCategory = true;

      if (query) {
        matchesName = property.name.toLocaleLowerCase('hu').includes(query);
      }

      if (category) {
        matchesCategory = property.category === category;
      }

      return matchesName && matchesCategory;
    });
  }

  private createEmptyProperty(): Properties {
    return {
      id: '',
      name: '',
      category: '',
      location: '',
      address: '',
      description: '',
      imageUrl: '',
      roomPrices: {
        Standard: 0,
        Superior: 0,
        Family: 0,
      },
    }
  }
}
