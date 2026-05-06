// 1. Importação das bibliotecas
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 2. Sua configuração do firebase
const firebaseConfig = {
  apiKey: "AIzaSyBe4tXfw6NT54t2I9p4Lr-DQW8Sh5QjYWw",
  authDomain: "hola-787e2.firebaseapp.com",
  projectId: "hola-787e2",
  storageBucket: "hola-787e2.firebasestorage.app",
  messagingSenderId: "1094205579693",
  appId: "1:1094205579693:web:88d69a761e781aa31ec124"
};

// 3. Inicialização das configurações
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 4. Função de Cadastro
window.function cadastrarComEmail() {
    // Pegar os valores que o usuário digitou
    const email = document.getElementById('e-mail').value; 
    const password = document.getElementById('password').value;

    // O que vai enviar para o Firebase criar a conta
    createUsersWithEmailAndPassword(auth, email, password) 
        .then((userCredential) => {
            alert("Sucesso! Usuário: " + userCredential.user.email);
        })
        .catch((error) => {
            alert("Erro: " + error.message);
        });
}