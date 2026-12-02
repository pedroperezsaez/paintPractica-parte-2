package com.paint.paintPrimeraPractica.model;

public class CanvasPermiso {
    private int idUser;
    private String username;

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
