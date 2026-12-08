function generarReporteEscudo (danioInicial, porcentajeAbsorcion) {
  const danioAbsorbido = danioInicial * (porcentajeAbsorcion / 100);
  const danioRetante = danioInicial - danioAbsorbido;
  return {
    danioInicial,
    porcentajeAbsorcion,
    danioAbsorbido,
    danioRetante
  };
}

module.exports = {generarReporteEscudo};