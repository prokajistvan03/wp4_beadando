import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { BookingsService } from '../../services/bookings-service';
import { Bookings } from '../../models/bookings.model';
import { Properties } from '../../models/properties.model';
import { PropertiesService } from '../../services/properties-service';
import { HttpErrorResponse } from '@angular/common/http';

export type StatusFilter = 'ALL' | 'Pending' | 'Confirmed' | 'Cancelled';

@Component({
  selector: 'app-bookings',
  imports: [],
  styleUrl: './bookings.scss',
  templateUrl: './bookings.html',
})
export class BookingsComponent implements OnInit {
  private readonly bookingsService = inject(BookingsService);
  private readonly propertiesService = inject(PropertiesService);
  private readonly cdr = inject(ChangeDetectorRef);

  public bookings: Bookings[] = [];
  public properties: Properties[] = [];
  public selectedStatus: StatusFilter = 'ALL';
  public errorMessage: string | null = null;

  public pendingCount = 0;
  public confirmedCount = 0;
  public cancelledCount = 0;
  public allCount = 0;

  public ngOnInit(): void {
    this.errorMessage = null;

    this.propertiesService.getAllProperties().subscribe({
      next: (props) => {
        this.properties = props;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Hiba történt a művelet során.';
        this.cdr.markForCheck();
      },
    });

    this.bookingsService.getAllBookings().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.bookings = this.bookings.map((booking) => ({
          ...booking,
          propertyName: this.getPropertyName(booking.propertyId),
        }));
        this.updateStatusCounts();
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Hiba a foglalások betöltésekor.';
        this.cdr.markForCheck();
      },
    });
  }

  public setStatusFilter(status: StatusFilter): void {
    this.selectedStatus = status;
    this.cdr.markForCheck();
  }

  public get filteredBookings(): Bookings[] {
    if (this.selectedStatus === 'ALL') {
      return this.bookings;
    }
    return this.bookings.filter((booking) => booking.status === this.selectedStatus);
  }

  public getPropertyName(propertyId: string): string {
    for (const prop of this.properties) {
      if (prop.id === propertyId) {
        return prop.name;
      }
    }
    return '';
  }

  private updateStatusCounts(): void {
    this.pendingCount = 0;
    this.confirmedCount = 0;
    this.cancelledCount = 0;
    this.allCount = 0;

    for (const booking of this.bookings) {
      if (booking.status === 'Pending') this.pendingCount++;
      else if (booking.status === 'Confirmed') this.confirmedCount++;
      else if (booking.status === 'Cancelled') this.cancelledCount++;
      this.allCount++;
    }
  }

  public confirmBooking(id: string) {
    this.bookingsService.confirmBooking(id).subscribe({
      next: () => {
        this.bookingsService.getAllBookings().subscribe({
          next: (bookings) => {
            this.bookings = bookings;
            this.updateStatusCounts();
            this.cdr.markForCheck();
          },
          error: () => {
            this.errorMessage = 'Hiba a lista frissítésekor.';
            this.cdr.markForCheck();
          }
        })
      },
      error: () => {
        this.errorMessage = 'Hiba a mentés során.';
        this.cdr.markForCheck();
      }
    });
  }

  public cancelBooking(id: string) {
    this.bookingsService.cancelBooking(id).subscribe({
      next: () => {
        this.bookingsService.getAllBookings().subscribe({
          next: (bookings) => {
            this.bookings = bookings;
            this.updateStatusCounts();
            this.cdr.markForCheck();
          },
          error: () => {
            this.errorMessage = 'Hiba a lista frissítésekor.';
            this.cdr.markForCheck();
          }
        })
      },
      error: () => {
        this.errorMessage = 'Hiba a mentés során.';
        this.cdr.markForCheck();
      }
    });
  }

  public clearError() {
    this.errorMessage = null;
  }
}