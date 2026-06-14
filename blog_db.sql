CREATE DATABASE IF NOT EXISTS blog_db;
USE blog_db;

DROP TABLE IF EXISTS autores;
DROP TABLE IF EXISTS posts;

CREATE TABLE autores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    imagen VARCHAR(255)
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    categoria VARCHAR(50),
    autor_id INT,
    FOREIGN KEY (autor_id) REFERENCES autores(id) ON DELETE CASCADE
);


INSERT INTO autores (nombre, email, imagen) VALUES
('Laura Gómez', 'laura.gomez@blog.com', 'https://dicebear.com'),
('Carlos Ruiz', 'carlos.ruiz@blog.com', 'https://dicebear.com'),
('Elena Marín', 'elena.marin@blog.com', 'https://dicebear.com'),
('David Peña', 'david.pena@blog.com', 'https://dicebear.com'),
('Sofía Castro', 'sofia.castro@blog.com', 'https://dicebear.com');


INSERT INTO posts (titulo, descripcion, fecha_creacion, categoria, autor_id) VALUES
(
    'Introducción Práctica a MySQL 8.4', 
    'En este post exploramos las novedades de rendimiento, la gestión de usuarios y optimizaciones clave en las últimas versiones de MySQL.', 
    '2026-06-10 09:30:00', 
    'Bases de Datos', 
    1
),
(
    'Cómo desplegar aplicaciones en Docker fácilmente', 
    'Una guía paso a paso para contenedorizar tus aplicaciones de Node.js y Python optimizando el tamaño de las imágenes finales.', 
    '2026-06-11 14:15:00', 
    'DevOps', 
    1
),
(
    'Tendencias de diseño UI/UX para este año', 
    'Analizamos el impacto de las interfaces minimalistas, el modo oscuro adaptativo y el uso de microinteracciones fluidas.', 
    '2026-06-12 11:00:00', 
    'Diseño', 
    3
),
(
    'Buenas prácticas con JavaScript Asíncrono', 
    'Aprende a dominar promesas, async/await y a gestionar correctamente la captura de errores en entornos de producción.', 
    '2026-06-13 17:45:00', 
    'Programación', 
    2
),
(
    'Estrategias de SEO técnico para Blogs', 
    'Optimiza el tiempo de carga, la estructura de las etiquetas de encabezado y los datos estructurados para mejorar en buscadores.', 
    '2026-06-14 10:00:00', 
    'Marketing', 
    1
);