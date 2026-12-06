package com.paint.paintPrimeraPractica.Respository;

import com.paint.paintPrimeraPractica.model.Canvas;
import com.paint.paintPrimeraPractica.model.CanvasPermiso;
import com.paint.paintPrimeraPractica.model.CanvasVersion;

import java.util.List;

public interface CanvasRepo {
    Canvas buscarCanvas(int id);

    List<Canvas> buscarTodosCanvas();

    int agregarCanvas(String nombre, int idUser, String figurasJson,
                      String fechaCreacion, String fechaModificacion);

    void eliminarCanvas(int id);

    void guardarFiguras(int id, String json);

    String buscarFigurasJson(int id);

    String buscarNombre(int id);

    int buscarIdUser(int id);

    void guardarNombre(int id, String nombre);

    void guardarFechaModificacion(int id, String fechaModificacion);

    void guardarVersion(int idCanvas, String figurasJson, String fechaGuardado);

    List<CanvasVersion> buscarVersiones(int idCanvas);

    List<Canvas> buscarCanvasDelUsuario(int idUser);

    List<Canvas> buscarCanvasPapelera(int idUser);

    void moverPapelera(int id);

    void restaurarCanvas(int id);

    List<Integer> buscarCanvasCompartidos(int idUser);

    void hacerPublico(int id, boolean publico);

    void compartir(int idCanvas, int idUser, boolean puedeEditar);

    void descompartir(int idCanvas, int idUser);

    List<CanvasPermiso> buscarCompartidos(int idCanvas);

    List<Integer> existePermiso(int idCanvas, int idUser);

    void actualizarPermiso(int idCanvas, int idUser, boolean puedeEditar);

    List<Integer> buscarPermisosEdicion(int idCanvas, int idUser);


}
