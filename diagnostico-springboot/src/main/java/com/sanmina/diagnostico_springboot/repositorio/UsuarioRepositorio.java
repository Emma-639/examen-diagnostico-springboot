package com.sanmina.diagnostico_springboot.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;
import com.sanmina.diagnostico_springboot.model.Usuario;

public interface UsuarioRepositorio extends JpaRepository<Usuario, Long> {
}
