class Corredor {
    constructor(id, latitud, longitud) {
        this.id = id;
        this.latitud = latitud;
        this.longitud = longitud;
    }

    validar() {
        const idRegex = /^[a-zA-Z0-9]{6}$/;
        if (!this.id || !idRegex.test(this.id)) {
            throw new Error("El ID debe ser alfanumérico de 6 caracteres.");
        }
        if (typeof this.latitud !== 'number' || typeof this.longitud !== 'number') {
            throw new Error("Latitud y Longitud deben ser valores numéricos.");
        }
    }
}

module.exports = Corredor;
