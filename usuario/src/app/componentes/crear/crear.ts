import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../servicios/usuario';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-crear',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './crear.html',
  styleUrls: ['./crear.css']
})
export class CrearComponent {
  form: FormGroup;
  mensajeExito: string = '';

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, this.validarNombre]],
      apellidoPaterno: ['', [Validators.required, this.validarApellido]],
      apellidoMaterno: ['', [Validators.required, this.validarApellido]],
      edad: ['', [Validators.required, Validators.pattern(/^[0-9]+$/), Validators.min(1)]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, this.validarEmailPersonalizado]]
    });
  }

  guardar(): void {
    console.log('Estado:', this.form.value);
    if (this.form.valid) {
      this.usuarioService.crearUsuario(this.form.value).subscribe(() => {
        this.mensajeExito = 'Usuario creado';
        setTimeout(() => this.router.navigate(['/listar']), 1500);
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  validarNombre(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(valor) ? null : { nombreInvalido: true };
  }

  validarApellido(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(valor) ? null : { apellidoInvalido: true };
  }

  validarEmailPersonalizado(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(valor) ? null : { emailInvalido: true };
  }
}
