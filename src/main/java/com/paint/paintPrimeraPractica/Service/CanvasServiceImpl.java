package com.paint.paintPrimeraPractica.Service;

import com.paint.paintPrimeraPractica.Respository.CanvasRepo;
import com.paint.paintPrimeraPractica.Respository.UserRepo;
import com.paint.paintPrimeraPractica.model.Canvas;
import com.paint.paintPrimeraPractica.model.CanvasPermiso;
import com.paint.paintPrimeraPractica.model.CanvasVersion;
import com.paint.paintPrimeraPractica.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class CanvasServiceImpl implements CanvasService {
    @Autowired
    CanvasRepo canvasRepo;
    @Autowired
    UserRepo userRepo;

    int contador = 4;
    int contadorNombre = 1;

    @Override
    public Canvas buscarCanvas(int id) {
        return canvasRepo.buscarCanvas(id);
    }


    @Override
    public int agregarCanvas(String nombre, int idUser, String figurasJson) {
        if (nombre.equals("Nuevo canvas")) {
            nombre = "Nuevo canvas " + contadorNombre;
            contadorNombre++;
        }

        String fecha = LocalDateTime.now().toString();
        fecha = fecha.substring(0, 16).replace("T", " ");

        return canvasRepo.agregarCanvas(nombre, idUser, figurasJson, fecha, fecha);
    }

    @Override
    public List<Canvas> buscarTodosCanvas() {
        return canvasRepo.buscarTodosCanvas();
    }


    @Override
    public void eliminarCanvas(int id) {
        canvasRepo.eliminarCanvas(id);
    }

    @Override
    public List<Canvas> buscarCanvasDelUsuario(int idUser) {
        return canvasRepo.buscarCanvasDelUsuario(idUser);
    }

    @Override
    public void guardarFiguras(int id, String json) {
        canvasRepo.guardarFiguras(id, json);
    }

    @Override
    public String buscarFigurasJson(int id) {
        return canvasRepo.buscarFigurasJson(id);
    }

    @Override
    public String buscarNombre(int id) {
        return canvasRepo.buscarNombre(id);
    }

    @Override
    public int buscarIdUser(int id) {
        return canvasRepo.buscarIdUser(id);
    }

    @Override
    public void guardarNombre(int id, String nombre) {
        canvasRepo.guardarNombre(id, nombre);
    }


    @Override
    public void guardarFechaModificacion(int id) {
        String fecha = LocalDateTime.now().toString();
        fecha = fecha.substring(0, 16).replace("T", " ");
        canvasRepo.guardarFechaModificacion(id, fecha);
    }

    public String nombreNuevoCanvas() {
        String nombre = "Nuevo canvas " + contadorNombre;
        contadorNombre++;
        return nombre;
    }

    @Override
    public String buscarFigurasVersion(int idCanvas, int idVersion) {
        for (CanvasVersion version : canvasRepo.buscarVersiones(idCanvas)) {
            if (version.getId() == idVersion) {
                return version.getFigurasJson();
            }
        }
        return canvasRepo.buscarFigurasJson(idCanvas);
    }


    @Override
    public List<CanvasVersion> buscarVersiones(int idCanvas) {
        return canvasRepo.buscarVersiones(idCanvas);
    }

    @Override
    public void guardarVersionAnterior(int id, String figurasNuevas) {
        String figurasAnteriores = canvasRepo.buscarFigurasJson(id);
        if (figurasAnteriores == null) {
            return;
        }
        if (figurasAnteriores.equals(figurasNuevas) == false) {
            String fecha = LocalDateTime.now().toString();
            fecha = fecha.substring(0, 16).replace("T", " ");
            canvasRepo.guardarVersion(id, figurasAnteriores, fecha);
        }
    }

    @Override
    public List<Canvas> buscarCanvasPapelera(int idUser) {
        return canvasRepo.buscarCanvasPapelera(idUser);
    }

    @Override
    public void moverPapelera(int id) {
        canvasRepo.moverPapelera(id);
    }

    @Override
    public void restaurarCanvas(int id) {
        canvasRepo.restaurarCanvas(id);
    }

    @Override
    public List<Canvas> buscarCanvasVisibles(int idUser) {
        List<Integer> compartidos = canvasRepo.buscarCanvasCompartidos(idUser);
        List<Canvas> visibles = new ArrayList<>();

        for (Canvas canvas : canvasRepo.buscarTodosCanvas()) {
            if (canvas.getIdUser() == idUser || canvas.isPublico() || compartidos.contains(canvas.getId())) {
                visibles.add(canvas);
            }
        }

        return visibles;
    }

    @Override
    public boolean puedeVer(int id, int idUser) {
        Canvas canvas = canvasRepo.buscarCanvas(id);

        if (canvas.getIdUser() == idUser) {
            return true;
        }
        if (canvas.isPublico()) {
            return true;
        }
        for (int idCanvas : canvasRepo.buscarCanvasCompartidos(idUser)) {
            if (idCanvas == id) {
                return true;
            }
        }


        return false;
    }

    @Override
    public void hacerPublico(int id, boolean publico) {
        canvasRepo.hacerPublico(id, publico);
    }

    @Override
    public void compartir(int idCanvas, String username, boolean puedeEditar) {
        User user = userRepo.buscarUser(username.trim());

        if (user == null) {
            return;
        }
        if (canvasRepo.buscarIdUser(idCanvas) == user.getId()) {
            return;
        }
        if (existePermiso(idCanvas, user.getId())) {
            canvasRepo.actualizarPermiso(idCanvas, user.getId(), puedeEditar);
            return;
        }

        canvasRepo.compartir(idCanvas, user.getId(), puedeEditar);
    }

    public boolean existePermiso(int idCanvas, int idUser) {
        List<Integer> permisos = canvasRepo.existePermiso(idCanvas, idUser);
        return !permisos.isEmpty();
    }

    @Override
    public boolean puedeEditar(int id, int idUser) {
        Canvas canvas = canvasRepo.buscarCanvas(id);

        if (canvas.getIdUser() == idUser) {
            return true;
        }
        if (canvas.isPublico()) {
            return true;
        }

        List<Integer> permisos = canvasRepo.buscarPermisosEdicion(id, idUser);
        return !permisos.isEmpty();
    }

    @Override
    public void descompartir(int idCanvas, int idUser) {
        canvasRepo.descompartir(idCanvas, idUser);
    }

    @Override
    public List<CanvasPermiso> buscarCompartidos(int idCanvas) {
        return canvasRepo.buscarCompartidos(idCanvas);
    }
}
