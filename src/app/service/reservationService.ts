import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class ReservationService {

    constructor(
        private http: HttpClient
    ) { }

    ListarReservation() {
        const url = `http://localhost:8080/Reservation/reservations`
        return this.http.get(url).pipe(
            map((resp: any) => {
                if (resp.status) {
                    const data = resp.data;
                    return data
                } else {
                    return []
                }
            })
        )
    }

    ActualizarReservations(data: any) {
        const url = `http://localhost:8080/Reservation/reservations`
        return this.http.post(url,data).pipe(
            map((resp: any) => {
                if (resp.status) {
                    const data = resp.data;
                    return data
                } else {
                    return []
                }
            })
        )
    }
}