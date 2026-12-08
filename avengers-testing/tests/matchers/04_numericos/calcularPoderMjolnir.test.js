const {
    obtenerEnergia,
    calcularPoderMjolnir,
    calcularProduccionEnergetica,
    procesarLecturaEnergetica
} = require('../../../src/matchers/04_numericos/calcularPoderMjolnir');

describe('Prueba de mayor del Poder de Mjolnir', () => {

    test('Prueba mayor que', () => {
        const resultado = calcularPoderMjolnir(100, 4, true);

        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(2000);
    });

    test('Prueba menor que', () => {
        const resultado = calcularPoderMjolnir(20, 4, true);

        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);
    });

});

describe('Producción energética', () => {

    test('Prueba de valor cercano', () => {
        const resultado = calcularProduccionEnergetica(0.1, 0.2, 0.3);

        expect(resultado).toBeCloseTo(0.6, 5);
    });

});

describe('Procesar Lectura Energética', () => {

    test('Recibir número', () => {
        const resultado = procesarLecturaEnergetica("20.5");

        expect(resultado).toBe(20.5);
    });

    test('Recibir NaN', () => {
        const resultado = procesarLecturaEnergetica("Error_Sensor");

        expect(resultado).toBeNaN();
    });

});