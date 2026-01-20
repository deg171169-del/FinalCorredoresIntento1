const CorredorFactory = require('../factories/corredorFactory');

class CorredorController {
    constructor() {
        this.service = CorredorFactory.getService();
    }

    guardarUbicacion = async (req, res) => {
        try {
            const datos = req.body;
            const resultado = await this.service.procesarUbicacion(datos);
            
            // Si hay alertas, devolvemos info extra, sino solo el corredor actualizado
            res.status(200).json({
                mensaje: "Ubicación procesada correctamente",
                datos: resultado.corredor,
                alertas_proximidad: resultado.alertas.length > 0 ? resultado.alertas : "Sin corredores cercanos"
            });
        } catch (error) {
            // Manejo de errores de negocio (validación) vs errores internos
            const status = error.message.includes("ID") || error.message.includes("numéricos") ? 400 : 500;
            res.status(status).json({ errorMsg: error.message });
        }
    }

    listarCorredores = async (req, res) => {
        try {
            const lista = await this.service.listarTodos();
            res.status(200).json(lista);
        } catch (error) {
            res.status(500).json({ errorMsg: "Error al obtener la lista de corredores." });
        }
    }
}

module.exports = new CorredorController();
