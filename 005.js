const clientes = {
    nome: "Paola",
    idade: 32,
    cpf: 11111111111,
    saldo: 200,
    efetuarPagamento: function(valor) {
    if(valor > this.saldo) {
    console.log("Saldo insuficiente");
    } else {
    this.saldo -= valor;
    console.log(`Pagamento efetuado. Saldo atual: ${this.saldo}`)
    }
    }
    };

    clientes.efetuarPagamento(50);