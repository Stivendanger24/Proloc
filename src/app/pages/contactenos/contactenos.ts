import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactenos',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './contactenos.html',
  styleUrl: './contactenos.scss',
})
export class Contactenos {
  form = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  sent = signal(false);
  onSubmit() {
    this.sent.set(true);
    setTimeout(() => this.sent.set(false), 5000);
    this.form = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  }
}
