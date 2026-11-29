import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { RoomPrices, Properties } from '../models/properties.model';

@Service()
export class PropertiesService {
    private readonly httpClient = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:3000';

    public getAllProperties(): Observable<Properties[]> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.get<Properties[]>(`${this.apiUrl}/properties`, { headers });
    }

    public getPropertyById(id: string): Observable<Properties> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.get<Properties>(`${this.apiUrl}/properties/${id}`, { headers });
    }

    public updateProperty(prop: Properties): Observable<Properties> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.put<Properties>(`${this.apiUrl}/properties/${prop.id}`, prop, { headers });
    }

    public saveProperty(prop: Properties): Observable<Properties> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.post<Properties>(`${this.apiUrl}/properties`, prop, { headers });
    }

    public deleteProperty(id: string): Observable<Properties> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.delete<Properties>(`${this.apiUrl}/properties/${id}`, { headers });
    }
}
