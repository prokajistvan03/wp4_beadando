import { inject, Component } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { PropertiesComponent } from '../../components/properties/properties.component'
import { FormsModule } from '@angular/forms';

@Component({
  imports: [Navbar, FormsModule, PropertiesComponent],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  private readonly router = inject(Router);


  public ngOnInit(): void {
    if (localStorage.getItem('token') === null) {
      this.router.navigateByUrl('/login');
    }
  }
}
