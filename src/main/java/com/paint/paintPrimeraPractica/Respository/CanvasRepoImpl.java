package com.paint.paintPrimeraPractica.Respository;

import com.paint.paintPrimeraPractica.model.Canvas;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class CanvasRepoImpl implements CanvasRepo {
    @Autowired
    JdbcTemplate jdbcTemplate;
    private final List<Canvas> canvasList = new ArrayList<>();

    public CanvasRepoImpl() {

    }

    @Override
    public Canvas buscarCanvas(int id) {
      String sql= "SELECT * FROM canvas WHERE id= ?";
        return jdbcTemplate.queryForObject(sql, (rs, rn)->{
            Canvas canvas=new Canvas(rs.getInt("id"),rs.getString("nombre"),
                    rs.getInt("id_user"),
                    rs.getString("figuras_json"),
                    rs.getString("fecha_creacion"),
                    rs.getString("fecha_modificacion"));
          return  canvas;
        },id);
    }

    @Override
    public List<Canvas> buscarTodosCanvas() {
       String sql= "SELECT * FROM canvas";
       return  jdbcTemplate.query(sql,(rs,rn)->{
           Canvas canvas=new Canvas(rs.getInt("id"),
                   rs.getString("nombre"),rs.getInt("id_user"),
                   rs.getString("figuras_json"),
                   rs.getString("fecha_creacion"),
                   rs.getString("fecha_modificacion"));
           return canvas;
       });
    }

    @Override
    public void agregarCanvas(int id, String nombre, int idUser, String figurasJson,
                              String fechaCreacion, String fechaModificacion) {
       String sql="INSERT INTO canvas (id,nombre,id_user,figuras_json,fecha_creacion,fecha_modificacion) " +
               "VALUES (?,?,?,?,?,?)";
       jdbcTemplate.update(sql,id,nombre,idUser,figurasJson,fechaCreacion,fechaModificacion);
    }

    @Override
    public void eliminarCanvas(int id) {
      String sql="DELETE FROM canvas WHERE id= ?";
      jdbcTemplate.update(sql,id);
    }

    @Override
    public void guardarFiguras(int id, String json) {
       String sql= "UPDATE canvas SET figuras_json = ? WHERE id = ?";
       jdbcTemplate.update(sql,json,id);
    }

    @Override
    public String buscarFigurasJson(int id) {
        String sql = "SELECT figuras_json FROM canvas WHERE id= ?";
        return jdbcTemplate.queryForObject(sql, (rs, rn) ->
                rs.getString("figuras_json"), id);

    }

    @Override
    public String buscarNombre(int id) {
       String sql= "SELECT nombre FROM canvas WHERE id=?";
      return jdbcTemplate.queryForObject(sql,(rs,rn)->
              rs.getString("nombre"),id);


    }

    @Override
    public int buscarIdUser(int id) {
       String sql="SELECT id_user FROM canvas WHERE id=?";
       return jdbcTemplate.queryForObject(sql,(rs,rn)->
               rs.getInt("id_user"),id);
    }

    @Override
    public void guardarNombre(int id, String nombre) {

        String sql="UPDATE canvas SET nombre= ? WHERE id= ?";
        jdbcTemplate.update(sql,nombre,id);
    }

    @Override
    public void guardarFechaModificacion(int id, String fechaModificacion) {

        String sql="UPDATE canvas SET fecha_modificacion = ? WHERE id = ?";
        jdbcTemplate.update(sql,fechaModificacion,id);
    }
}
