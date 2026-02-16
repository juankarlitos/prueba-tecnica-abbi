import { Component } from '@angular/core';
import { MascotasComponent } from './components/mascotas/mascotas.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [MascotasComponent],
    template: '<app-mascotas></app-mascotas>'
})
export class AppComponent {
    title = 'frontend';}