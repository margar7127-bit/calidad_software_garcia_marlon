const {
    obtenerHeroesDisponibles,
    obtenerObjetosHeroesDisponibles
} = require('../../../src/matchers/05_arreglos/equipo');

describe('prueba obtener heroes disponibles', ()=>{
    
   test('Incluye Thor entre héroes disponibles', ()=>{
    const heroes = [
        {nombre: "Thor", energia:90, ocupado:false},
        {nombre: "Hulk", energia:80, ocupado:true},
        {nombre: "Iron Man", energia:70, ocupado:false},
    ]

    const resultado = obtenerHeroesDisponibles (heroes);
    expect(resultado).toContain('Thor');
   } )

})

describe('prueba obtener objetos heroes disponibles', ()=>{
    
   test('Incluye Thor entre héroes disponibles', ()=>{
    const heroes = [
        {nombre: "Thor", energia:90, ocupado:false},
        {nombre: "Hulk", energia:80, ocupado:true},
        {nombre: "Iron Man", energia:70, ocupado:false},
    ]

    const resultado = obtenerObjetosHeroesDisponibles (heroes);
    expect(resultado).toContainEqual({nombre: "Thor", energia:90, ocupado:false});
   } );

    test('Determinar tamaño del arreglo', ()=>{
    const heroes = [
        {nombre: "Thor", energia:90, ocupado:false},
        {nombre: "Hulk", energia:80, ocupado:true},
        {nombre: "Iron Man", energia:70, ocupado:false},
    ]

    const resultado = obtenerObjetosHeroesDisponibles (heroes);
    expect(resultado).toHaveLength(2);
   } );
   
});