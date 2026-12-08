const {obtenerEnergia} = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia');

describe('Prueba de Buscar Heroe', () => {
    test('Buscar y mostar energia undefined', () => {
        const heroes = [
            {nombre: "IronMan", modelo: 'X35', energia: 80 },
            {nombre: "Thor", modelo: 'z54', energia: 70 },
            {nombre: "Loki", modelo: 'X75', energia: 80 }
        ]
        
        const nombreHeroe = 'thanos'
        const resultado = obtenerEnergia( heroes, nombreHeroe)
        expect(resultado).toBeUndefined();});
    });

    
    test('Buscar y mostar energia defined', () => {
        const heroes = [
            {nombre: "IronMan", modelo: 'X35', energia: 80 },
            {nombre: "Thor", modelo: 'z54', energia: 70 },
            {nombre: "Loki", modelo: 'X75', energia: 80 }
        ]
        
        const nombreHeroe = 'IronMan'
        const resultado = obtenerEnergia( heroes, nombreHeroe)
        expect(resultado).toBeDefined();});

