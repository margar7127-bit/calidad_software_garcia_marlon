const {autorizarCapitanAmerica} = require('../../../../src/matchers/02_booleano/toBeFalsy/autorizarCapitanAmerica');
describe('autorizar Mision de Capitan America', () => {
    test('Esperar Negativa de Autorizacion Capitan America', () => {
        const energia = 60;
        const escudo = 40;
        
        const resultado = autorizarCapitanAmerica(energia, escudo);
        expect(resultado).toBeFalsy();});
    });