CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL
);

CREATE TABLE canvas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_user INT NOT NULL,
    figuras_json TEXT,
    fecha_creacion VARCHAR(20),
    fecha_modificacion VARCHAR(20),
    num_objetos INT DEFAULT 0,
    eliminado BOOLEAN NOT NULL DEFAULT 0,
    publico BOOLEAN NOT NULL DEFAULT 0,
    FOREIGN KEY (id_user) REFERENCES users(id)
);
CREATE TABLE  canvas_version (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_canvas INT NOT NULL,
    figuras_json TEXT,
    fecha_guardado VARCHAR(20),
    FOREIGN KEY (id_canvas) REFERENCES canvas(id)
);

CREATE TABLE canvas_permiso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_canvas INT NOT NULL,
    id_user INT NOT NULL,
    FOREIGN KEY (id_canvas) REFERENCES canvas(id),
    FOREIGN KEY (id_user) REFERENCES users(id),
    puede_editar BOOLEAN NOT NULL DEFAULT 0
);