// ========================================
// CONFIGURAÇÕES DO CATÁLOGO
// Baiano Utilidades
// ========================================

var CONFIG = {
    // Nome da loja
    storeName: 'Baiano Utilidades',
    
    // WhatsApp (número com código do país, sem espaços ou caracteres especiais)
    whatsappNumber: '5541991016102',
    
    // Senha do painel admin (troque por uma senha forte!)
    adminPassword: 'baiano2024',
    
    // Mensagem padrão do WhatsApp
    whatsappMessage: 'Olá! Gostaria de fazer um pedido:',
    
    // Cores do tema (usado apenas como referência, Tailwind usa classes)
    theme: {
        primary: '#f97316',  // brand-500
        secondary: '#ea580c' // brand-600
    }
};

// Não altere abaixo desta linha
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
