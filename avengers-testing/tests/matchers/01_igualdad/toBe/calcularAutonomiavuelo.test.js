const { calcularAutonomiaVuelo} = 
    require('../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelo')
describe('Autonomia de vuelo de Iron Man', ()=>{

    test('Calculo los minutos de vuelo', ()=>{
        const energia= 100;
        const consumo = 5;
        const resultado = 
            calcularAutonomiaVuelo(energia, consumo);
        expect(resultado).toBe(17);
    })    

    test('Calculo los minutos de vuelo con resreva', () => {
        const resultado = 
            calcularAutonomiaVuelo(20,5);
        expect(resultado).toBe(1);
    });

    test('Calculo los minutos de vuelo con resreva insuficiente', ()=>{
        const resultado =
            calcularAutonomiaVuelo(100,5);
            expect(resultado).toBe(17);

    });
})

