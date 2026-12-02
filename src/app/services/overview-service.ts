import { inject, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PropertyOverview } from '../models/overviews.model';

@Service()
export class OverviewService {
    private readonly httpClient = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:3000';

    public getPropertyOverview(propertyId: string): Observable<PropertyOverview> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.get<PropertyOverview>(`${this.apiUrl}/properties/${propertyId}/overview`, { headers });
    }
}
