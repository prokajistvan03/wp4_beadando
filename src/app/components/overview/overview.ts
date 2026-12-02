import { ChangeDetectorRef, inject, Component, OnInit } from '@angular/core';
import { PropertiesService } from '../../services/properties-service';
import { BookingsService } from '../../services/bookings-service';
import { OverviewService } from '../../services/overview-service';
import { Properties } from '../../models/properties.model';
import { PropertyOverview } from '../../models/overviews.model';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  imports: [FormsModule, DatePipe],
  selector: 'app-overview',
  styleUrl: './overview.scss',
  templateUrl: './overview.html',
})
export class OverviewComponent implements OnInit {
  private readonly propertiesService = inject(PropertiesService);
  private readonly bookingsService = inject(BookingsService);
  private readonly overviewService = inject(OverviewService);
  private readonly cdr = inject(ChangeDetectorRef);

  public properties: Properties[] = [];
  protected selectedProperty: Properties | null = null;
  public overview: PropertyOverview | null = null;

  public ngOnInit(): void {
    this.loadPropertiesNames();
  }

  public onPropertyChange(property: Properties | null) {
    if (!property) {
      this.overview = null;
      this.cdr.markForCheck();
      return;
    }

    this.overviewService.getPropertyOverview(property.id).subscribe({
      next: (data) => {
        this.overview = data;

        console.log(this.overview);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Hiba az áttekintés lekérésekor:', err);
        this.overview = null;
        this.cdr.markForCheck();
      }
    });
  }

  public loadPropertiesNames() {
    this.propertiesService.getAllProperties().subscribe({
      next: (props) => {
        this.properties = props;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.log('Hiba a lekérés során: ', err);
        this.cdr.markForCheck();
      }
    });
  }
}
