import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { RoomService } from '../service/roomService';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-room',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatSnackBarModule
  ],
  templateUrl: './room.html',
  styleUrl: './room.scss',
})
export class Room implements OnInit {
  displayedColumns: string[] = ['id', 'number', 'type', 'price', 'available'];
  datarooms = [];

  formRoom!: FormGroup;

  @ViewChild('modalReserva') modalReserva!: TemplateRef<any>;
  form!: FormGroup;

  private dialogRef: any;

  constructor(
    private roomservice: RoomService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.initForm();
    this.listadatos();
  }

  initForm() {
    this.formRoom = new FormGroup({
      id: new FormControl(null),
      number: new FormControl(null, [Validators.required, Validators.maxLength(5)]),
      type: new FormControl(null, [Validators.required, Validators.maxLength(50)]),
      price: new FormControl(null, [Validators.required, Validators.maxLength(5)]),
      available: new FormControl(null),
    })
  }

  listadatos() {
    this.roomservice.ListarRooms().subscribe(
      (resp: any) => {
        this.datarooms = resp;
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

  cambiarDisponibilidad(id: number, available: boolean) {

    const data = {
      available: !available
    }

    this.roomservice.ActualizarRooms(id, data).subscribe(
      (resp: any) => {
        if (resp !== null) {
          this.snackBar.open(
            'Estado de la habitación modificado correctamente',
            'Cerrar',
            {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            }
          );
          this.listadatos();
        }
      },
      (error) => {
        console.error('Error al obtener la lista de estados', error);
        this.snackBar.open(
          'Error al modificar el estado',
          'Cerrar',
          {
            duration: 3000,
            panelClass: ['snackbar-error']
          }
        );
        this.listadatos();
      }
    )
  }

  guardar() {
    this.formRoom.patchValue({ available: true })
    this.roomservice.GuardarRooms(this.formRoom.getRawValue()).subscribe(
      (resp: any) => {
        if (resp !== null) {
          this.snackBar.open(
            'Se Inserto Exitosamente el cuarto',
            'Cerrar',
            {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            }
          );
          this.listadatos();
          this.cerrarModal();
        }
      },
      (error) => {
        console.error('Error al obtener la lista de estados', error);
        this.snackBar.open(
          'Error al insertar el cuarto',
          'Cerrar',
          {
            duration: 3000,
            panelClass: ['snackbar-error']
          }
        );
        this.listadatos();
      }
    )
  }

}
