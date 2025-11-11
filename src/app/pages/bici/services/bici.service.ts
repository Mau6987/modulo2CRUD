// src/app/bici/services/bici.service.ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Bici } from '../interfaces/bici.interface';

@Injectable({
  providedIn: 'root'
})
export class BiciService {
  private httprequest = inject(HttpClient);

  public url: string = 'http://localhost:3000/bicis';

  getBicis(): Observable<Bici[]> {
    return this.httprequest.get<Bici[]>(this.url);
  }

  getBiciById(id: number): Observable<Bici> {
    return this.httprequest.get<Bici>(`${this.url}/${id}`);
  }

  createBici(bici: Bici): Observable<Bici> {
    return this.httprequest.post<Bici>(this.url, bici);
  }

  updateBici(id: number, bici: Bici): Observable<Bici> {
    return this.httprequest.put<Bici>(`${this.url}/${id}`, bici);
  }

  deleteBici(id: number): Observable<void> {
    return this.httprequest.delete<void>(`${this.url}/${id}`);
  }
}
