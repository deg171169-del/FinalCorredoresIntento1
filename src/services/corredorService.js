const { calcularDistanciaGPS } = require('../utils/geoUtils');
const Corredor = require('../models/corredor');

class CorredorService {
    constructor(dao) {
        this.dao = dao; // Inyección de dependencia del DAO
    }

    async procesarUbicacion(datos) {
        // 1. Crear y Validar Modelo
        const corredor = new Corredor(datos.id, datos.latitud, datos.longitud);
        corredor.validar();

        // 2. Guardar o Actualizar
        this.dao.guardarOActualizar(corredor);

        // 3. Lógica de alertas de proximidad
        const otrosCorredores = this.dao.obtenerTodosMenos(corredor.id);
        const alertas = [];

        otrosCorredores.forEach(otro => {
            const distancia = calcularDistanciaGPS(
                corredor.latitud, corredor.longitud,
                otro.latitud, otro.longitud
            );

            if (distancia < 50) {
                alertas.push({
                    id: otro.id,
                    distancia: parseFloat(distancia.toFixed(2)) // Redondeamos para legibilidad
                });
            }
        });

        return {
            corredor,
            alertas
        };
    }

    async listarTodos() {
        return this.dao.obtenerTodos();
    }
}

module.exports = CorredorService;
