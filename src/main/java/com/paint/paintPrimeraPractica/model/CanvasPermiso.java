package com.paint.paintPrimeraPractica.model;

public class CanvasPermiso {
    private int idUser;
    private String username;
    private boolean puedeEditar;
    public CanvasPermiso(int idUser, String username, boolean puedeEditar) {
        this.idUser = idUser;
        this.username = username;
        this.puedeEditar = puedeEditar;
    }

    public boolean isPuedeEditar() {
        return puedeEditar;
    }

    public void setPuedeEditar(boolean puedeEditar) {
         this.puedeEditar = puedeEditar;
    }

    public int getIdUser() {
        return idUser;
    }

    public void setIdUser(int idUser) {
        this.idUser = idUser;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public CanvasPermiso(int idUser, String username){
        this.idUser=idUser;
        this.username=username;
    }
}
