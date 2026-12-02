const { generarReporteEscudo } = require('../../../src/matchers/toEqual/generarReporteEscudo');

describe('Generacionde reporte de escudo', () => {
  test('Calculo el daño absorbido y el daño retante', () => {
    const danioInicial = 100;
    const porcentajeAbsorcion = 50;
    const resultado = generarReporteEscudo(danioInicial, porcentajeAbsorcion);
    expect(resultado).toEqual({
        danioInicial,
        porcentajeAbsorcion,
        danioAbsorbido: 50,
        danioRetante: 50
    });
  });
});