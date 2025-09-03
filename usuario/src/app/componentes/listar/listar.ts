import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UsuarioService } from '../../servicios/usuario';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-listar',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './listar.html',
  styleUrls: ['./listar.css']
})
export class ListarComponent implements OnInit {
  usuarios: any[] = [];
  error: string = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: data => {
        this.usuarios = data;
      },
      error: err => {
        console.error('Error al cargar usuarios:', err);
        this.error = 'No se pudo cargar la lista de usuarios.';
      }
    });
  }

  editarUsuario(id: number): void {
    this.router.navigate(['/editar', id]);
  }

  eliminarUsuario(id: number): void {
    const confirmacion = confirm('¿Estás seguro de que quieres eliminar este usuario?');
    if (confirmacion) {
      this.usuarioService.eliminarUsuario(id).subscribe(() => {
        this.usuarios = this.usuarios.filter(u => u.id !== id);
      });
    }
  }
}

