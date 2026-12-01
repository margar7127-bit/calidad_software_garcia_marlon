const{recargarEnergia} = require('../src/recargarEnergia')

test('Recargar Energía para nuevos disparos', () => {
    const resultado = recargarEnergia(30 , 25);
    expect(resultado).toBe(55);
})


test('Recargar Energía para disparo eliminador', () => {
    const resultado = recargarEnergia(7 , 80);
    expect(resultado).toBe(87);
})