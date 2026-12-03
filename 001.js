let listaDeCompras = ["Arroz", "Feijão", "Macarrão", "Leite", "Ovo"
];

listaDeCompras.push("Pão", "Manteiga");

console.log("Lista de Compras:", listaDeCompras); 

console.log(' Total de itens na Lista:'+ listaDeCompras.length);

listaDeCompras.forEach(function(item)
{
    console.log("_"+ item);
});
