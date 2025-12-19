import { Component, TemplateRef, ViewChild } from '@angular/core';
import { ReservationService } from '../service/reservationService';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RoomService } from '../service/roomService';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-reservacion',
  imports: [
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './reservacion.html',
  styleUrl: './reservacion.scss',
})
export class Reservacion {
  displayedColumns: string[] = ['id', 'customerName', 'checkInDate', 'checkOutDate'];
  datareservation = [];
  datarooms: {
    id: number;
    number: string;
    type: string;
    price: number;
    available: boolean;
  }[] = [];


  @ViewChild('modalReserva') modalReserva!: TemplateRef<any>;
  formReservation!: FormGroup;

  private dialogRef: any;

  constructor(
    private reservationservice: ReservationService,
    private dialog: MatDialog,
    private roomservice: RoomService,
    private snackBar: MatSnackBar,
  ) {
  }

  ngOnInit() {
    this.initForm();
    this.listadatos();
    this.listadatos1();
  }

  initForm() {
    this.formReservation = new FormGroup({
      id: new FormControl(null),
      customerName: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      checkInDate: new FormControl(null, [Validators.required, Validators.maxLength(50)]),
      checkOutDate: new FormControl(null, [Validators.required, Validators.maxLength(5)]),
      roomId: new FormControl(null, [Validators.required]),
    })
  }

  listadatos1() {
    this.roomservice.ListarRooms().subscribe(
      (resp: any) => {
        this.datarooms = resp.filter((room: any) => room.available);;
      },
      (error) => {
        console.error('Error al obtener la lista de estados', error);
      }
    );
  }

  listadatos() {
    this.reservationservice.ListarReservation().subscribe(
      (resp: any) => {
        this.datareservation = resp;
      },
      (error) => {
        console.error('Error al obtener la lista de estados', error);
      }
    );
  }

  abrirModal() {
    this.dialogRef = this.dialog.open(this.modalReserva, {
      width: '450px'
    });
  }

  cerrarModal() {
    this.dialogRef.close();
  }

  guardar() {
    const formValue = this.formReservation.getRawValue();

    const payload = {
      ...formValue,
      checkInDate: formValue.checkInDate
        ? formValue.checkInDate + 'T00:00:00'
        : null,
      checkOutDate: formValue.checkOutDate
        ? formValue.checkOutDate + 'T23:59:59'
        : null
    };
    this.reservationservice.ActualizarReservations(payload).subscribe(
      (resp: any) => {
        if (resp !== null) {
          this.snackBar.open(
            'Estado de la Recepcion se guardo correctamente',
            'Cerrar',
            {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            }
          );
          this.listadatos();
          this.listadatos1();
          this.cerrarModal();
        }
      },
      (error) => {
        console.error('Error al obtener la lista de estados', error);
        this.snackBar.open(
          'Error al guardar la recepcion',
          'Cerrar',
          {
            duration: 3000,
            panelClass: ['snackbar-error']
          }
        );
        this.listadatos();
        this.listadatos1();
        this.cerrarModal();
      }
    )

  }

}
