import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';

@Injectable({
    providedIn: 'root'
})
export class MascotaService {

    private apiUrl = 'http://localhost:3000/api/mascotas';

    constructor(private http: HttpClient) { }

    listarMascotas(filtros?: { tipo?: string, raza?: string }): Observable<any> {
        let params = new HttpParams();
        if (filtros?.tipo) {
            params = params.set('tipo', filtros.tipo);
        }
        if (filtros?.raza) {
            params = params.set('raza', filtros.raza);
        }
        return this.http.get<any>(this.apiUrl, { params });
    }

    obtenerMascota(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    crearMascota(mascota: Mascota): Observable<any> {
        return this.http.post<any>(this.apiUrl, mascota);
    }

    actualizarMascota(id: number, mascota: Mascota): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${id}`, mascota);
    }

    eliminarMascota(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/${id}`);
    }
}