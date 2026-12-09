const {
    generarCodigoMision, transferirEnergia
} = require('../../../src/matchers/07_string/codigos.js');

describe('prueba generar codigo mision', ()=>{
    
   test('El codigo comienza con SHIELD', ()=>{
    const resultado = generarCodigoMision('alta', 25)
    console.log(resultado);
    expect(resultado).toMatch(/^SHIELD/);
   } )

  

})

describe('transferencia de energia', ()=>{
    
   test('Transfiere correctamente', ()=>{
    const resultado = transferirEnergia(80, 40, 20)
    console.log(resultado);
    expect(resultado).toEqual({
        energiaOrigen:60,
        energiaDestino: 60
    });
   } )
    test('Rechaza transferencia de 0 unidades', ()=>{
   expect(()=> {transferirEnergia(20, 40, -30)}).toThrow('La cantidad debe ser mayor que cero')
   })
      test('Rechaza energia insuficiente', ()=>{
   expect(()=> {transferirEnergia(20, 40, 30)}).toThrow('energia insuficiente'
       );
   })
    test('Impide superar capacida maxima', ()=>{
    expect(()=> {transferirEnergia(80, 90, 20)}).toThrow('Capacidad maxima superada'
       );
   } )
   test('comprueba el tipo de excepcion', ()=>{
   expect(()=> {transferirEnergia(80, 90, 20)}).toThrow(Error
       );
       
   })


  

})
