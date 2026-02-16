import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota';

@Component({
    selector: 'app-mascotas',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './mascotas.component.html',
    styleUrls: ['./mascotas.component.css']
})
export class MascotasComponent implements OnInit {

    mascotas: Mascota[] = [];
    mascotaForm: Mascota = this.nuevaMascota();
    editando: boolean = false;
    mostrarFormulario: boolean = false;
    mensaje: string = '';
    tipoMensaje: string = '';

    // Filtros
    filtroTipo: string = '';
    filtroRaza: string = '';

    constructor(private mascotaService: MascotaService) { }

    ngOnInit(): void {
        this.cargarMascotas();
    }

    nuevaMascota(): Mascota {
        return {
            nombre: '',
            tipo: '',
            raza: '',
            edad: 0,
            peso: 0,
            dueno: ''
        };
    }

    cargarMascotas(): void {
        const filtros: any = {};
        if (this.filtroTipo) filtros.tipo = this.filtroTipo;
        if (this.filtroRaza) filtros.raza = this.filtroRaza;

        this.mascotaService.listarMascotas(filtros).subscribe({
            next: (response) => {
                this.mascotas = response.data;
            },
            error: (error) => {
                this.mostrarMensaje('Error al cargar las mascotas', 'error');
            }
        });
    }

    aplicarFiltros(): void {
        this.cargarMascotas();
    }

    limpiarFiltros(): void {
        this.filtroTipo = '';
        this.filtroRaza = '';
        this.cargarMascotas();
    }

    abrirFormulario(): void {
        this.mascotaForm = this.nuevaMascota();
        this.editando = false;
        this.mostrarFormulario = true;
    }

    editarMascota(mascota: Mascota): void {
        this.mascotaForm = { ...mascota };
        this.editando = true;
        this.mostrarFormulario = true;
    }

    cancelar(): void {
        this.mostrarFormulario = false;
        this.mascotaForm = this.nuevaMascota();
        this.editando = false;
    }

    guardar(): void {
        if (!this.validarFormulario()) return;

        if (this.editando && this.mascotaForm.id) {
            this.mascotaService.actualizarMascota(this.mascotaForm.id, this.mascotaForm).subscribe({
                next: () => {
                    this.mostrarMensaje('Mascota actualizada correctamente', 'exito');
                    this.cancelar();
                    this.cargarMascotas();
                },
                error: (error) => {
                    this.mostrarMensaje('Error al actualizar la mascota', 'error');
                }
            });
        } else {
            this.mascotaService.crearMascota(this.mascotaForm).subscribe({
                next: () => {
                    this.mostrarMensaje('Mascota creada correctamente', 'exito');
                    this.cancelar();
                    this.cargarMascotas();
                },
                error: (error) => {
                    this.mostrarMensaje('Error al crear la mascota', 'error');
                }
            });
        }
    }

    eliminarMascota(id: number | undefined): void {
        if (!id) return;
        if (confirm('¿Está seguro de eliminar esta mascota?')) {
            this.mascotaService.eliminarMascota(id).subscribe({
                next: () => {
                    this.mostrarMensaje('Mascota eliminada correctamente', 'exito');
                    this.cargarMascotas();
                },
                error: (error) => {
                    this.mostrarMensaje('Error al eliminar la mascota', 'error');
                }
            });
        }
    }

    validarFormulario(): boolean {
        if (!this.mascotaForm.nombre.trim()) {
            this.mostrarMensaje('El nombre es obligatorio', 'error');
            return false;
        }
        if (!this.mascotaForm.tipo.trim()) {
            this.mostrarMensaje('El tipo es obligatorio', 'error');
            return false;
        }
        if (!this.mascotaForm.raza.trim()) {
            this.mostrarMensaje('La raza es obligatoria', 'error');
            return false;
        }
        if (this.mascotaForm.edad < 0) {
            this.mostrarMensaje('La edad debe ser mayor o igual a 0', 'error');
            return false;
        }
        if (this.mascotaForm.peso <= 0) {
            this.mostrarMensaje('El peso debe ser mayor a 0', 'error');
            return false;
        }
        if (!this.mascotaForm.dueno.trim()) {
            this.mostrarMensaje('El dueño es obligatorio', 'error');
            return false;
        }
        return true;
    }

    mostrarMensaje(texto: string, tipo: string): void {
        this.mensaje = texto;
        this.tipoMensaje = tipo;
        setTimeout(() => {
            this.mensaje = '';
        }, 3000);
    }
}