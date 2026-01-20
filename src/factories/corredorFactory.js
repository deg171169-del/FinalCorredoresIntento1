// /src/factories/corredorFactory.js

const CorredorDaoMemory = require('../daos/corredorDaoMemory');
const CorredorService = require('../services/corredorService');

// Singleton para mantener la persistencia en memoria viva durante la ejecución
let daoInstance = null;

class CorredorFactory {
    // Fíjate que diga 'static' antes de getService
    static getService() {
        if (!daoInstance) {
            daoInstance = new CorredorDaoMemory();
        }
        return new CorredorService(daoInstance);
    }
}

// ¡IMPORTANTE! Asegúrate de estar exportando LA CLASE directamente, 
// no una instancia (new CorredorFactory) ni un objeto envuelto.
module.exports = CorredorFactory; 
