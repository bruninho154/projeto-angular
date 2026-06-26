import { Component, inject } from '@angular/core';
import { RegistroModel } from '../models/registro.model';
import { AuthService } from '../services/auth.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private authService = inject(AuthService);
  private router = inject(Router);

  form = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    senha: new FormControl('', [Validators.required]),
  });

  async onSubmit() {
    if (this.form.valid) {
      const request: RegistroModel = {
        nome: this.form.get('nome')?.value ?? '',
        email: this.form.get('email')?.value ?? '',
        senha: this.form.get('senha')?.value ?? '',
      };

      await this.authService.post(request);
      alert('Conta criada com sucesso.');
      this.router.navigate(['']);
    } else {
      alert('Formulário Inválido.');
    }
  }
}
