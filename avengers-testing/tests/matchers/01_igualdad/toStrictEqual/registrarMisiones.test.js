const {registrarMisiones} = require('../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones');
describe('registrarMisiones', () => {

    test('Se registra una nueva mision con los datos proporcionados', () => {
        const nombre= 'mision de prueba';
        const dificultad= 5;
        const descripcion= 'descripcion de prueba';
        const resultado = registrarMisiones(nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: "Mision de prueba",
            dificultad: 5,
            descripcion: "descripcion de prueba",
            completada: false,
            recompensa: 500
        });
    });
});