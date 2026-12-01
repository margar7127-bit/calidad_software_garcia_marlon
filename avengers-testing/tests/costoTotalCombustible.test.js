const {costoTotalCombustible}
    =require('../src/costoTotalCombustible')

test('calcular costo combustible diesel', ()=> {
    const resultado = costoTotalCombustible(40, 5, 3)
    expect(resultado).toBe(800)
})