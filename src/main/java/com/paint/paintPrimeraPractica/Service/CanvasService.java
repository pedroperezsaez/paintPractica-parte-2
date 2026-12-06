package com.paint.paintPrimeraPractica.Service;

import com.paint.paintPrimeraPractica.model.Canvas;
import com.paint.paintPrimeraPractica.model.CanvasPermiso;
import com.paint.paintPrimeraPractica.model.CanvasVersion;

import java.util.List;

public interface CanvasService {
    Canvas buscarCanvas(int id);

    int agregarCanvas(String nombre, int idUser, String figurasJson);

    List<Canvas> buscarTodosCanvas();

    void eliminarCanvas(int id);

    List<Canvas> buscarCanvasDelUsuario(int idUser);

    void guardarFiguras(int id, String json);

    String buscarFigurasJson(int id);

    String buscarNombre(int id);

    int buscarIdUser(int id);

    void guardarNombre(int id, String nombre);

    void guardarFechaModificacion(int id);

    String nombreNuevoCanvas();

    String buscarFigurasVersion(int idCanvas, int idVersion);

    List<CanvasVersion> buscarVersiones(int idCanvas);

    void guardarVersionAnterior(int id, String figurasNuevas);

    List<Canvas> buscarCanvasPapelera(int idUser);

    void moverPapelera(int id);

    void restaurarCanvas(int id);

    List<Canvas> buscarCanvasVisibles(int idUser);

    boolean puedeVer(int id, int idUser);

    void hacerPublico(int id, boolean publico);

    void compartir(int idCanvas, String username, boolean puedeEditar);

    void descompartir(int idCanvas, int idUser);

    List<CanvasPermiso> buscarCompartidos(int idCanvas);

    boolean puedeEditar(int id, int idUser);
}
