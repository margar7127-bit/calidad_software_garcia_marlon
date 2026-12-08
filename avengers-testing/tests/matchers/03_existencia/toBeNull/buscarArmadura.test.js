const {autorizarCapitanAmerica} = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
const { buscarArmadura } = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
describe('Prueba de Buscar Armadura', () => {
    test('Buscar armadura que devuelva null', () => {
        const armadurasAEvaluar = [
            {nombre: "IronMan", modelo: 'X35', energia: 80 },
            {nombre: "Thor", modelo: 'z54', energia: 70 },
            {nombre: "Loki", modelo: 'X75', energia: 80 }
        ]
        
        const modeloABuscar = 'X77'
        const resultado = buscarArmadura( armadurasAEvaluar, modeloABuscar)
        expect(resultado).toBeNull();});
    });