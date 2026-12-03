function calculoImc(peso, altura){
    let Imc = peso / (altura *altura);
    // return imc; sem fixar o tamanho do numero de casas decimais
    return Imc.toFixed(2);
}

console.log("IMC par 70kg e 1.75m: " + calculoImc(70, 1,.75));