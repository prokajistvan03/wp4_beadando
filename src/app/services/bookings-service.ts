import { inject, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bookings } from '../models/bookings.model';

@Service()
export class BookingsService {
    private readonly httpClient = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:3000';

    public getAllBookings(): Observable<Bookings[]> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.get<Bookings[]>(`${this.apiUrl}/bookings`, { headers });
    }

    public getBookingById(id: string): Observable<Bookings> {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.get<Bookings>(`${this.apiUrl}/bookings/${id}`, { headers });
    }

    public confirmBooking(id: string) {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.post<Bookings>(`${this.apiUrl}/bookings/${id}/confirm`, '', { headers });
    }

    public cancelBooking(id: string) {
        const headers = new HttpHeaders({
            authorization: `bearer ${localStorage.getItem('token')}`
        });
        return this.httpClient.post<Bookings>(`${this.apiUrl}/bookings/${id}/cancel`, '', { headers });
    }
}
