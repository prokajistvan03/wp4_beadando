import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, LoginResponse } from '../models/auth.model';
import { Observable } from 'rxjs';

@Service()
export class UserService {
    private readonly httpClient = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:3000';

    public loginUser(credentials: LoginRequest): Observable<LoginResponse> {
        return this.httpClient.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials);
    }
}
