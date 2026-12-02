import { inject, Component } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { PropertiesComponent } from '../../components/properties/properties.component'
import { FormsModule } from '@angular/forms';
import { Sidebar } from '../../components/sidebar/sidebar';
import { BookingsComponent } from '../../components/bookings/bookings.component';
import { OverviewComponent } from '../../components/overview/overview';

@Component({
  imports: [Navbar, FormsModule, PropertiesComponent, Sidebar, BookingsComponent, OverviewComponent],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  private readonly router = inject(Router);

  protected activeMenu: string | null = null;

  public ngOnInit(): void {
    if (localStorage.getItem('token') === null) {
      this.router.navigateByUrl('/login');
    }
  }

  public handleMenuSelect(menu: string): void {
    this.activeMenu = menu;
  }
}
