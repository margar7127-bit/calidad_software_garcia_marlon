const { calcularEdad } = require('../src/edad');

test('testcalcularEdad', () => {
    const resultado = calcularEdad(1990, 2023);
    expect(resultado).toBe(33);
});