const db = require('../config/db');


// Obtener todos los registros
exports.obtenerRegistros = (req, res) => {

    const sql = 'SELECT * FROM registro';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};


// Obtener registro por ID
exports.obtenerRegistrosPorID = (req, res) => {

    const { id } = req.params;

    const sql = 'SELECT * FROM registro WHERE id_registro = ?';

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (results.length === 0) {
            return res.status(404).json({
                mensaje: 'Registro no encontrado'
            });
        }

        res.json(results[0]);
    });
};


// Crear Registro
exports.crearRegistros = (req, res) => {

    const { nombre, correo, estado } = req.body;

    if (!nombre || !correo) {
        return res.status(400).json({
            mensaje: 'Nombre y correo son obligatorios'
        });
    }

    const sql = `
        INSERT INTO registro(nombre, correo, estado)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [nombre, correo, estado], (err, result) => {

        if (err) {

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'El correo ya está registrado'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al crear el registro'
            });
        }

        res.status(201).json({
            mensaje: 'Registro creado',
            id_registro: result.insertId
        });
    });
};


// Actualizar registro
exports.actualizarRegistro = (req, res) => {

    const { id } = req.params;
    const { nombre, correo, estado } = req.body;

    if (!nombre || !correo) {
        return res.status(400).json({
            mensaje: 'Nombre y correo son obligatorios'
        });
    }

    const sql = `
        UPDATE registro
        SET nombre = ?, correo = ?, estado = ?
        WHERE id_registro = ?
    `;

    db.query(sql, [nombre, correo, estado, id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Registro no encontrado'
            });
        }

        res.json({
            mensaje: 'Registro actualizado'
        });
    });
};


// Eliminar Registro
exports.eliminarRegistro = (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM registro WHERE id_registro = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Registro no encontrado'
            });
        }

        res.json({
            mensaje: 'Registro eliminado'
        });
    });
};