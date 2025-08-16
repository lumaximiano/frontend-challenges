// =====================================================
// DESAFIO VALIDADOR INTERATIVO
// =====================================================

// ETAPA 1: SELECIONAR OS ELEMENTOS DA PÁGINA (DOM)
const passwordInput = document.getElementById('password-input');
const togglePassword = document.getElementById('toggle-password');
const ruleLength = document.getElementById('rule-length');
const ruleUppercase = document.getElementById('rule-uppercase');
const ruleLowercase = document.getElementById('rule-lowercase');
const ruleNumber = document.getElementById('rule-number');
const ruleSpecial = document.getElementById('rule-special');

// ETAPA 2: CRIAR A FUNÇÃO DE VALIDAÇÃO
function validatePassword(senha) {

    if (senha.length >= 8) {
        ruleLength.classList.add('valid');
    } else {
        ruleLength.classList.remove('valid');
    }

    let temMaiuscula = false;
    let temMinuscula = false;
    let temNumero = false;
    let temEspecial = false;

    for (let i = 0; i < senha.length; i++) {
        const caractere = senha[i];
        if (caractere >= 'A' && caractere <= 'Z') { temMaiuscula = true; } 
        else if (caractere >= 'a' && caractere <= 'z') { temMinuscula = true; } 
        else if (caractere >= '0' && caractere <= '9') { temNumero = true; }
        else if (caractere !== ' ') { temEspecial = true; }
    }

    if (temMaiuscula) { ruleUppercase.classList.add('valid'); } 
    else { ruleUppercase.classList.remove('valid'); }

    if (temMinuscula) { ruleLowercase.classList.add('valid'); } 
    else { ruleLowercase.classList.remove('valid'); }

    if (temNumero) { ruleNumber.classList.add('valid'); } 
    else { ruleNumber.classList.remove('valid'); }

    if (temEspecial) { ruleSpecial.classList.add('valid'); } 
    else { ruleSpecial.classList.remove('valid'); }
}

// ETAPA 3: CONECTA O INPUT À FUNÇÃO DE VALIDAÇÃO
passwordInput.addEventListener('input', () => {
    const senhaAtual = passwordInput.value;
    validatePassword(senhaAtual);
});

// ETAPA 4: LÓGICA PARA MOSTRAR/OCULTAR A SENHA
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Alterna a classe do ícone entre 'fa-eye' e 'fa-eye-slash'
    togglePassword.classList.toggle('fa-eye-slash');
});


// Garante que o estado inicial esteja limpo
validatePassword('');
