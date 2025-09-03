import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../servicios/usuario';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './editar.html',
  styleUrls: ['./editar.css']
})
export class Editar implements OnInit {
  form: FormGroup;
  id: number = 0;
  mensajeExito: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private usuarioService: UsuarioService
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

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.usuarioService.obtenerUsuario(this.id).subscribe(data => {
      this.form.patchValue(data);
    });
  }

  actualizar(): void {
    if (this.form.valid) {
      const confirmar = confirm('¿Estás seguro de que deseas actualizar este usuario?');
      if (confirmar) {
        this.usuarioService.actualizarUsuario(this.id, this.form.value).subscribe(() => {
          this.mensajeExito = 'Usuario actualizado correctamente';
          setTimeout(() => this.router.navigate(['/listar']), 1500);
        });
      }
    } else {
      this.form.markAllAsTouched();
    }
  }

  validarNombre(control: any): any {
    const valor = control.value;
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(valor) ? null : { nombreInvalido: true };
  }

  validarApellido(control: any): any {
    const valor = control.value;
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(valor) ? null : { apellidoInvalido: true };
  }

  validarEmailPersonalizado(control: any): any {
    const valor = control.value;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(valor) ? null : { emailInvalido: true };
  }
}
