import { Component, inject, OnInit, signal } from '@angular/core';
import { Properties } from '../../models/properties.model';
import { PropertiesService } from '../../services/properties-service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-create-property-page',
  styleUrl: './create-property-page.scss',
  templateUrl: './create-property-page.html',
})
export class CreatePropertyPage {
  public newProperty: Properties = this.createEmptyProperty();
  private readonly propertiesService = inject(PropertiesService);
  private readonly router = inject(Router);

  public saveProperty(prop: Properties): void {
    this.propertiesService.saveProperty(prop).subscribe({
      next: () => {
        console.log("Sikeres");
        this.backToList();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  protected backToList(): void {
    this.router.navigateByUrl('/dashboard');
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
