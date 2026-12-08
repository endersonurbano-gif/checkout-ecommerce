// ========================================
// SECAO 1 - CARRINHO
// ========================================

function calcularSubtotal(itens) {
    let subtotal = 0;

    for (let item of itens) {
        subtotal += item.preco * item.quantidade;
    }

    return subtotal;
}

function contarItens(itens) {
    let quantidadeTotal = 0;

    for (let item of itens) {
        quantidadeTotal += item.quantidade;
    }

    return quantidadeTotal;
}

// ========================================
// SECAO 2 - CUPONS DE DESCONTO
// ========================================


function aplicarCupom(subtotal, codigo) {
    let total = subtotal;

    if (codigo === "DESC10") {
        total = subtotal * 0.90;
    } else if (codigo === "DESC20" && subtotal >= 200) {
        total = subtotal * 0.80;
    } else if (codigo === "FRETEGRATIS") {
        total = subtotal - 15;
    }

    if (total < 0) {
        total = 0;
    }

    return total;
}



// ========================================
// SECAO 3 - FINALIZACAO DA COMPRA
// ========================================


function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubtotal(itens);
    const total = aplicarCupom(subtotal, codigoCupom);
    const quantidadeItens = contarItens(itens);
    const desconto = subtotal - total;

    return {
        quantidadeItens: quantidadeItens,
        subtotal: subtotal,
        desconto: desconto,
        total: total
    };
}


// ========================================
// SECAO 4 - TESTES
// ========================================

const itens = [
    { nome: "Camiseta", preco: 50, quantidade: 2 },
    { nome: "Tenis", preco: 150, quantidade: 1 }
];

console.log("Teste DESC10:", finalizarCompra(itens, "DESC10"));

console.log("Teste DESC20:", finalizarCompra(itens, "DESC20"));

const itensBaratos = [
    { nome: "Caderno", preco: 50, quantidade: 2 }
];

console.log("Teste abaixo de R$ 200:",
    finalizarCompra(itensBaratos, "DESC20"));

console.log("Teste FRETEGRATIS:",
    finalizarCompra(itens, "FRETEGRATIS"));

console.log("Teste cupom inválido:",
    finalizarCompra(itens, "INVALIDO"));

const itensBaratos2 = [
    { nome: "Caneta", preco: 10, quantidade: 1 }
];

console.log("Teste desconto superior ao subtotal:",
finalizarCompra(itensBaratos2, "FRETEGRATIS"));
