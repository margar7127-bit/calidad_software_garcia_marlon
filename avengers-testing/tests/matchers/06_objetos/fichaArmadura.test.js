const {
    generarFichaArmadura
} = require('../../../src/matchers/06_objetos/fichaArmadura');

describe('prueba generar ficha armadura', ()=>{
    
   test('Incluye Thor entre héroes disponibles', ()=>{
    const resultado = generarFichaArmadura('Mark 85', 90)
    console.log(resultado)
    expect(resultado).toHaveProperty('modelo');
   } )

   test('Comprueba sistemas', ()=>{
    const resultado = generarFichaArmadura('Mark 85', 90)
    console.log(resultado)
    expect(resultado).toMatchObject(
        {
        estado: 'OPERATIVA',
        sistemas: {
            vuelo: true
        }
    });
   } )

})

