package com.paint.paintPrimeraPractica.controller;


import com.paint.paintPrimeraPractica.Service.CanvasService;
import com.paint.paintPrimeraPractica.model.Canvas;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@Controller
public class CanvasController {
    @Autowired
    CanvasService canvasService;

    @GetMapping("/paint")
    public String mostrarPaint(Model model, HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        model.addAttribute("todosLosCanvasUsuario", canvasService.buscarCanvasDelUsuario(idUser));
        model.addAttribute("todosLosCanvas", canvasService.buscarTodosCanvas());
        model.addAttribute("idUser", idUser);
        model.addAttribute("esDuenyo", false);
        model.addAttribute("esEditor", false);
        model.addAttribute("figurasJson", "[]");

        return "paint";
    }


    @GetMapping("/paint/{id}")
    public String enviarCanvas(Model model, @PathVariable int id,
                               @RequestParam(defaultValue = "0") int version,
                               HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");
        if (!canvasService.puedeVer(id, idUser)) {
            return "redirect:/paint";
        }

        Canvas canvas = canvasService.buscarCanvas(id);
        boolean esDuenyo=canvas.getIdUser()==idUser;
        boolean esEditor;

        if (esDuenyo) {
            esEditor = true;
        } else {
            esEditor = canvasService.puedeEditar(id, idUser);
        }
        model.addAttribute("esDuenyo",esDuenyo);

        model.addAttribute("canvasSeleccionado", canvas);
        model.addAttribute("todosLosCanvasUsuario", canvasService.buscarCanvasDelUsuario(idUser));
        model.addAttribute("todosLosCanvas", canvasService.buscarTodosCanvas());
        model.addAttribute("nombreCanvas", canvasService.buscarNombre(id));
        model.addAttribute("idUser", idUser);
        model.addAttribute("esEditor", esEditor);
        model.addAttribute("versiones", canvasService.buscarVersiones(id));
        model.addAttribute("versionSeleccionada", version);
        model.addAttribute("figurasActuales", canvasService.buscarFigurasJson(id));
        model.addAttribute("figurasJson", canvasService.buscarFigurasVersion(id, version));
        model.addAttribute("compartidos", canvasService.buscarCompartidos(id));
        return "paint";
    }


    @PostMapping("/paint/eliminarCanvas/{id}")
    public String eliminarCanvas(@PathVariable int id, HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");


        if (canvasService.buscarIdUser(id) != idUser) {
            return "redirect:/paint";
        }
        canvasService.moverPapelera(id);
        return "redirect:/paint";
    }

    @PostMapping("/paint/{id}/guardar")
    public String guardarCanvas(@PathVariable int id, @RequestParam String figuras,
                                @RequestParam String nombre, HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");
        if (!canvasService.puedeEditar(id, idUser)) {
            return "redirect:/paint";
        }
        nombre = nombre.trim();
        if (nombre.isEmpty()) {
            nombre = "Nuevo Canvas " + id;
        }

        canvasService.guardarNombre(id, nombre);
        canvasService.guardarVersionAnterior(id, figuras);
        canvasService.guardarFiguras(id, figuras);
        canvasService.guardarFechaModificacion(id);


        return "redirect:/paint/" + id;
    }
    @GetMapping("/paint/otros-canvas")
    public String otrosCanvas(Model model, HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        model.addAttribute("todosLosCanvas",
                canvasService.buscarCanvasVisibles(idUser));

        return "otros-canvas";
    }

    @GetMapping("/paint/mis-canvas")
    public String misCanvas(Model model, HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        model.addAttribute("todosLosCanvasUsuario",
                canvasService.buscarCanvasDelUsuario(idUser));

        return "mis-canvas";
    }


    @GetMapping("/paint/nuevo")
    public String nuevoCanvas(HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");
        int idCanvas = canvasService.agregarCanvas("Nuevo canvas", idUser, "");
        return "redirect:/paint/" + idCanvas;
    }

    @PostMapping("/paint/{id}/autoguardar")
    public String guardarCanvasAuto(@PathVariable int id,
                                    @RequestParam String figuras,
                                    HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        if (!canvasService.puedeEditar(id, idUser)) {
            return "redirect:/paint";
        }

        canvasService.guardarVersionAnterior(id, figuras);
        canvasService.guardarFiguras(id, figuras);
        canvasService.guardarFechaModificacion(id);

        return "redirect:/paint/" + id;
    }

@PostMapping("/paint/{id}/recuperar/{idVersion}")
    public String recuperarVersion(@PathVariable int id, @PathVariable int idVersion, HttpSession session){
        int idUser=(int) session.getAttribute("idUser");
    if (!canvasService.puedeEditar(id, idUser)) {
        return "redirect:/paint";
    }
        String figuras=canvasService.buscarFigurasVersion(id,idVersion);
        canvasService.guardarVersionAnterior(id,figuras);
        canvasService.guardarFechaModificacion(id);
    canvasService.guardarFiguras(id, figuras);
        return "redirect:/paint/"+id;
}
@GetMapping("/paint/papelera")
    public String papelera(Model model, HttpSession session){
        int idUser=(int) session.getAttribute("idUser");
        model.addAttribute("canvasPapelera", canvasService.buscarCanvasPapelera(idUser));
        return "papelera";
}
@PostMapping("/paint/papelera/restaurar/{id}")
    public String restaurarCanvas (@PathVariable int id, HttpSession session){
        int idUser=(int) session.getAttribute("idUser");
        if (canvasService.buscarIdUser(id)!=idUser){
            return "redirect:/paint/papelera";
        }
        canvasService.restaurarCanvas(id);
        return "redirect:/paint/papelera";
}
@PostMapping("/paint/papelera/eliminar/{id}")
    public String eliminarDefinitivo (@PathVariable int id, HttpSession session){
        int idUser=(int) session.getAttribute("idUser");
        if (canvasService.buscarIdUser(id) != idUser){
            return "redirect:/paint/papelera";
        }
        canvasService.eliminarCanvas(id);
        return "redirect:/paint/papelera";
}

@PostMapping("/paint/{id}/publico")
    public String cambiarPublico(@PathVariable int id, @RequestParam boolean publico, HttpSession session){
        int idUser=(int) session.getAttribute("idUser");
        if (canvasService.buscarIdUser(id)!=idUser){
            return "redirect:/paint/"+id;
        }
        canvasService.hacerPublico(id,publico);
        return "redirect:/paint/"+id;
}

    @PostMapping("/paint/{id}/compartir")
    public String compartirCanvas(@PathVariable int id,
                                  @RequestParam String username,
                                  @RequestParam boolean puedeEditar,
                                  HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        if (canvasService.buscarIdUser(id) != idUser) {
            return "redirect:/paint/" + id;
        }
        canvasService.compartir(id, username, puedeEditar);
        return "redirect:/paint/" + id;
    }
    @PostMapping("/paint/{id}/descompartir/{idCompartido}")
    public String descompartirCanvas(@PathVariable int id, @PathVariable int idCompartido,
                                     HttpSession session) {
        int idUser = (int) session.getAttribute("idUser");

        if (canvasService.buscarIdUser(id) != idUser) {
            return "redirect:/paint/" + id;
        }
        canvasService.descompartir(id, idCompartido);
        return "redirect:/paint/" + id;
    }
}
