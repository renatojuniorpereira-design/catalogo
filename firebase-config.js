// ========================================
// CONFIGURAÇÃO FIREBASE - BAIANO UTILIDADES
// ========================================

// Configuração do Firebase
var firebaseConfig = {
    apiKey: "AIzaSyCYDm1bS0pgEDKrfc-Wg0QAbpc1j83h6jk",
    authDomain: "baiano-utilidades.firebaseapp.com",
    databaseURL: "https://baiano-utilidades-default-rtdb.firebaseio.com",
    projectId: "baiano-utilidades",
    storageBucket: "baiano-utilidades.firebasestorage.app",
    messagingSenderId: "217837360881",
    appId: "1:217837360881:web:da585647693713b229bb50"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Referência ao banco de dados
var database = firebase.database();

// ========================================
// FUNÇÕES DO BANCO DE DADOS
// ========================================

// Salvar produtos no Firebase
function saveProductsToFirebase(products) {
    return database.ref('products').set(products);
}

// Carregar produtos do Firebase
function loadProductsFromFirebase(callback) {
    database.ref('products').on('value', function(snapshot) {
        var products = snapshot.val() || [];
        callback(products);
    });
}

// Salvar categorias no Firebase
function saveCategoriesToFirebase(categories) {
    return database.ref('categories').set(categories);
}

// Carregar categorias do Firebase
function loadCategoriesFromFirebase(callback) {
    database.ref('categories').on('value', function(snapshot) {
        var categories = snapshot.val() || [];
        callback(categories);
    });
}

// Exportar funções globais
window.saveProductsToFirebase = saveProductsToFirebase;
window.loadProductsFromFirebase = loadProductsFromFirebase;
window.saveCategoriesToFirebase = saveCategoriesToFirebase;
window.loadCategoriesFromFirebase = loadCategoriesFromFirebase;
window.database = database;
