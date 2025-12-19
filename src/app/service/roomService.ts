import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class RoomService {

    constructor(
        private http: HttpClient
    ) { }

    ListarRooms() {
        const url = `http://localhost:8080/Room/rooms`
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

    ActualizarRooms(id: number, data: any) {
        const url = `http://localhost:8080/Room/rooms/${id}`
        return this.http.put(url,data).pipe(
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

    GuardarRooms(data: any) {
        const url = `http://localhost:8080/Room/rooms`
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