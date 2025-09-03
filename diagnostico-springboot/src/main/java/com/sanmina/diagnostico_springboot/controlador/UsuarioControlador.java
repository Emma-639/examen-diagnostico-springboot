package com.sanmina.diagnostico_springboot.controlador;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import com.sanmina.diagnostico_springboot.model.Usuario;
import com.sanmina.diagnostico_springboot.repositorio.UsuarioRepositorio;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:4200") // ✅ Permite conexión desde Angular
@RestController
@RequestMapping("/api/v1/usuario")
public class UsuarioControlador {

    @Autowired
    private UsuarioRepositorio repositorio;

    @GetMapping
    public List<Usuario> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Usuario> obtener(@PathVariable Long id) {
        return repositorio.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody Usuario usuario, BindingResult result) {
        if (result.hasErrors()) {
            List<String> errores = result.getFieldErrors().stream()
                    .map(e -> "El campo " + e.getField() + " es inválido: " + e.getDefaultMessage())
                    .collect(Collectors.toList());
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "msg", "error",
                    "data", Map.of("errors", errores)
            ));
        }
        return ResponseEntity.ok(repositorio.save(usuario));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Usuario usuario, BindingResult result) {
        if (!repositorio.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        usuario.setId(id);
        return crear(usuario, result);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        return repositorio.findById(id).map(u -> {
            repositorio.delete(u);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
