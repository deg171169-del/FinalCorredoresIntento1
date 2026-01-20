class CorredorDaoMemory {
    constructor() {
        this.corredores = new Map(); // Usamos Map para acceso rápido por ID
    }

    guardarOActualizar(corredor) {
        this.corredores.set(corredor.id, corredor);
        return corredor;
    }

    obtenerTodos() {
        return Array.from(this.corredores.values());
    }

    obtenerTodosMenos(idExcluido) {
        // Retorna todos los corredores excepto el que estamos comparando
        return Array.from(this.corredores.values()).filter(c => c.id !== idExcluido);
    }
}

module.exports = CorredorDaoMemory;
