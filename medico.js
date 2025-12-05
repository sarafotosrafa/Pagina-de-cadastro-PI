/* ==========================================================================
	SELETORES
	========================================================================== */

const partnerFormSection = document.getElementById('partner-form-section');
const openModalBtn = document.getElementById('open-terms-modal'); 


/* ==========================================================================
	PARTE 1: LÓGICA DO MODAL (TERMOS DE USO)
	========================================================================== */

const modalOverlay = document.getElementById('terms-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

if (modalOverlay && openModalBtn && closeModalBtn) {
    
    // Abrir Modal
    openModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.classList.add('show');
    });

    // Fechar Modal (Botão X)
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('show');
    });

    // Fechar ao clicar fora do card (no fundo escuro)
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('show');
        }
    });
}


/* ==========================================================================
	PARTE 2: MÁSCARAS (CNPJ e Telefone)
	========================================================================== */

// --- FUNÇÃO DE MÁSCARA GENÉRICA ---
function applyMask(input, maskFunction) {
    if (input) {
        input.addEventListener('input', (e) => {
            e.target.value = maskFunction(e.target.value);
        });
    }
}

// --- FUNÇÕES DE MÁSCARA ESPECÍFICAS ---

// Máscara de CNPJ (XX.XXX.XXX/0001-XX)
function maskCNPJ(value) {
    value = value.replace(/\D/g, ""); 
    value = value.replace(/^(\d{2})(\d)/, "$1.$2");
    value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
    value = value.replace(/(\d{4})(\d)/, "$1-$2");
    return value.substring(0, 18);
}

// Máscara de Telefone (DDD + Número - (XX) XXXXX-XXXX ou (XX) XXXX-XXXX)
function maskPhone(value) {
    value = value.replace(/\D/g, "");
    value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
    value = value.replace(/(\d)(\d{4})$/, "$1-$2");
    return value.substring(0, 15);
}

// --- APLICAÇÃO DAS MÁSCARAS AOS INPUTS ---

// CNPJ no Cadastro Parceiro
const inputCNPJ = partnerFormSection.querySelector('input[placeholder="CNPJ"]');
applyMask(inputCNPJ, maskCNPJ);

// Telefone no Cadastro Parceiro
const inputPhonePartner = partnerFormSection.querySelector('input[type="tel"]');
applyMask(inputPhonePartner, maskPhone);