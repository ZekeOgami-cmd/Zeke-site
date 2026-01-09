// Funções úteis: validações, formatação
function formatCurrency(value) {
    return `R$ ${value.toFixed(2)}`;
}

// Exemplo de validação (não usada, mas inclusa)
function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
}