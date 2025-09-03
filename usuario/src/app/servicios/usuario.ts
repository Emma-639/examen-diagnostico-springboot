import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private apiUrl = 'http://localhost:8080/api/v1/usuario';

  constructor(private http: HttpClient) {}

  listarUsuarios() {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearUsuario(usuario: any) {
    return this.http.post<any>(this.apiUrl, usuario);
  }

  obtenerUsuario(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  actualizarUsuario(id: number, usuario: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, usuario);
  }

  eliminarUsuario(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
