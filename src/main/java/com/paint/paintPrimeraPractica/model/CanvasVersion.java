package com.paint.paintPrimeraPractica.model;

public class CanvasVersion {
    private int id;
    private int idCanvas;
    private String figurasJson;
    private String fechaGuardado;
public CanvasVersion(int id, int idCanvas, String figurasJson, String fechaGuardado){
    this.id=id;
    this.idCanvas=idCanvas;
    this.figurasJson=figurasJson;
    this.fechaGuardado=fechaGuardado;
}

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getIdCanvas() {
        return idCanvas;
    }

    public void setIdCanvas(int idCanvas) {
        this.idCanvas = idCanvas;
    }

    public String getFigurasJson() {
        return figurasJson;
    }

    public void setFigurasJson(String figurasJson) {
        this.figurasJson = figurasJson;
    }

    public String getFechaGuardado() {
        return fechaGuardado;
    }

    public void setFechaGuardado(String fechaGuardado) {
        this.fechaGuardado = fechaGuardado;
    }
}

