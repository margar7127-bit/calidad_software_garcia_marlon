const {autorizarMisionHulk} = require('../../../../src/matchers/02_booleano/toBeTruthy/autorizarMisionHulk');
describe('autorizar Mision de Hulk', () => {
    test('Deberia autorizar la mision si Hulk tiene suficiente energia y control emocional', () => {
        const energia = 60;
        const controlEmocional = 70;
        const lesionado = false;
        const resultado = autorizarMisionHulk(energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();});
    });