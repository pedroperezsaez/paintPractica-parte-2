package com.paint.paintPrimeraPractica.Respository;

import com.paint.paintPrimeraPractica.model.Canvas;
import com.paint.paintPrimeraPractica.model.CanvasPermiso;
import com.paint.paintPrimeraPractica.model.CanvasVersion;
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
        String sql = "SELECT * FROM canvas WHERE id= ?";
        return jdbcTemplate.queryForObject(sql, (rs, rn) -> {
            Canvas canvas = new Canvas(rs.getInt("id"), rs.getString("nombre"),
                    rs.getInt("id_user"),
                    rs.getString("figuras_json"),
                    rs.getString("fecha_creacion"),
                    rs.getString("fecha_modificacion"),
                    rs.getBoolean("publico"));
            return canvas;
        }, id);
    }

    @Override
    public List<Canvas> buscarTodosCanvas() {
        String sql = "SELECT * FROM canvas";
        return jdbcTemplate.query(sql, (rs, rn) -> {
            Canvas canvas = new Canvas(rs.getInt("id"),
                    rs.getString("nombre"), rs.getInt("id_user"),
                    rs.getString("figuras_json"),
                    rs.getString("fecha_creacion"),
                    rs.getString("fecha_modificacion"),
                    rs.getBoolean("publico"));
            return canvas;
        });
    }

    @Override
    public int agregarCanvas(String nombre, int idUser, String figurasJson,
                             String fechaCreacion, String fechaModificacion) {
        String sql = "INSERT INTO canvas (nombre, id_user, figuras_json, fecha_creacion, fecha_modificacion) " +
                "VALUES (?,?,?,?,?)";

        jdbcTemplate.update(sql, nombre, idUser, figurasJson, fechaCreacion, fechaModificacion);

        String sqlId = "SELECT id FROM canvas WHERE id_user = ? ORDER BY id DESC LIMIT 1";
        return jdbcTemplate.queryForObject(sqlId, (rs, rn) -> rs.getInt("id"), idUser);
    }

    @Override
    public void eliminarCanvas(int id) {
        jdbcTemplate.update("DELETE FROM canvas_permiso WHERE id_canvas = ?", id);
        jdbcTemplate.update("DELETE FROM canvas_version WHERE id_canvas = ?", id);
        jdbcTemplate.update("DELETE FROM canvas WHERE id = ?", id);
    }






    @Override
    public void guardarFiguras(int id, String json) {
        String sql = "UPDATE canvas SET figuras_json = ? WHERE id = ?";
        jdbcTemplate.update(sql, json, id);
    }




    @Override
    public String buscarFigurasJson(int id) {
        String sql = "SELECT figuras_json FROM canvas WHERE id= ?";
        return jdbcTemplate.queryForObject(sql, (rs, rn) ->
                rs.getString("figuras_json"), id);

    }



    @Override
    public String buscarNombre(int id) {
        String sql = "SELECT nombre FROM canvas WHERE id=?";
        return jdbcTemplate.queryForObject(sql, (rs, rn) ->
                rs.getString("nombre"), id);


    }




    @Override
    public int buscarIdUser(int id) {
        String sql = "SELECT id_user FROM canvas WHERE id=?";
        return jdbcTemplate.queryForObject(sql, (rs, rn) ->
                rs.getInt("id_user"), id);
    }





    @Override
    public void guardarNombre(int id, String nombre) {

        String sql = "UPDATE canvas SET nombre= ? WHERE id= ?";
        jdbcTemplate.update(sql, nombre, id);
    }



    @Override
    public void guardarFechaModificacion(int id, String fechaModificacion) {

        String sql = "UPDATE canvas SET fecha_modificacion = ? WHERE id = ?";
        jdbcTemplate.update(sql, fechaModificacion, id);
    }

    @Override
    public void guardarVersion(int idCanvas, String figurasJson, String fechaGuardado) {
        String sql = "INSERT INTO canvas_version (id_canvas, figuras_json, fecha_guardado) VALUES(?,?,?)";
        jdbcTemplate.update(sql, idCanvas, figurasJson, fechaGuardado);

    }




    @Override
    public List<CanvasVersion> buscarVersiones(int idCanvas) {
        String sql = "SELECT * FROM canvas_version WHERE id_canvas=? ORDER BY id DESC";

        return jdbcTemplate.query(sql, (rs, rn) ->

                new CanvasVersion(
                        rs.getInt("id"),
                        rs.getInt("id_canvas"),
                        rs.getString("figuras_json"),
                        rs.getString("fecha_guardado")
                ), idCanvas);
    }




    @Override
    public List<Canvas> buscarCanvasDelUsuario(int idUser) {
        String sql = "SELECT * FROM canvas WHERE id_user = ? AND eliminado = 0";
        return jdbcTemplate.query(sql, (rs, rn) ->
                new Canvas(rs.getInt("id"), rs.getString("nombre"), rs.getInt("id_user"),
                        rs.getString("figuras_json"), rs.getString("fecha_creacion"),
                        rs.getString("fecha_modificacion"), rs.getBoolean("publico")), idUser);
    }

    @Override
    public List<Canvas> buscarCanvasPapelera(int idUser) {
        String sql = "SELECT * FROM canvas WHERE id_user = ? AND eliminado = 1";
        return jdbcTemplate.query(sql, (rs, rn) ->
                new Canvas(rs.getInt("id"), rs.getString("nombre"), rs.getInt("id_user"),
                        rs.getString("figuras_json"), rs.getString("fecha_creacion"),
                        rs.getString("fecha_modificacion"), rs.getBoolean("publico")), idUser);
    }






    @Override
    public void moverPapelera(int id) {
        jdbcTemplate.update("UPDATE canvas SET eliminado = 1 WHERE id = ?", id);
    }

    @Override
    public void restaurarCanvas(int id) {
        jdbcTemplate.update("UPDATE canvas SET eliminado = 0 WHERE id = ?", id);
    }

    @Override
    public List<Integer> buscarCanvasCompartidos(int idUser) {
        String sql = "SELECT id_canvas FROM canvas_permiso WHERE id_user =?";
        return jdbcTemplate.query(sql, (rs, rn) -> rs.getInt("id_canvas"), idUser);
    }


    @Override
    public void hacerPublico(int id, boolean publico) {
        String sql = "UPDATE canvas SET publico = ? WHERE id = ?";
        jdbcTemplate.update(sql, publico, id);
    }


    @Override
    public void compartir(int idCanvas, int idUser, boolean puedeEditar) {
        String sql = "INSERT INTO canvas_permiso (id_canvas, id_user, puede_editar) VALUES (?,?,?)";
        jdbcTemplate.update(sql, idCanvas, idUser, puedeEditar);
    }


    @Override
    public void descompartir(int idCanvas, int idUser) {
        jdbcTemplate.update("DELETE FROM canvas_permiso WHERE id_canvas = ? AND id_user = ?",
                idCanvas, idUser);
    }

    public List<CanvasPermiso> buscarCompartidos(int idCanvas) {
        String sql = "SELECT users.id, users.username, canvas_permiso.puede_editar " +
                "FROM canvas_permiso " +
                "JOIN users ON users.id = canvas_permiso.id_user " +
                "WHERE canvas_permiso.id_canvas = ?";

        return jdbcTemplate.query(sql, (rs, rn) -> {
            CanvasPermiso permiso = new CanvasPermiso(
                    rs.getInt("id"),
                    rs.getString("username"),
                    rs.getBoolean("puede_editar"));
            return permiso;
        }, idCanvas);
    }


    @Override
    public List<Integer> existePermiso(int idCanvas, int idUser) {
        String sql = "SELECT id FROM canvas_permiso WHERE id_canvas = ? AND id_user = ?";
        return jdbcTemplate.query(sql, (rs, rn) -> rs.getInt("id"), idCanvas, idUser);
    }

    @Override
    public void actualizarPermiso(int idCanvas, int idUser, boolean puedeEditar) {
        String sql = "UPDATE canvas_permiso SET puede_editar = ? WHERE id_canvas = ? AND id_user = ?";
        jdbcTemplate.update(sql, puedeEditar, idCanvas, idUser);
    }

    @Override
    public List<Integer> buscarPermisosEdicion(int idCanvas, int idUser) {
        String sql = "SELECT id FROM canvas_permiso WHERE id_canvas = ? AND id_user = ? AND puede_editar = 1";
        return jdbcTemplate.query(sql, (rs, rn) -> rs.getInt("id"), idCanvas, idUser);
    }


}
