// Importa o array de categorias e a função que cria a estrutura HTML do carrossel.
import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

/**
 * Evento principal: Dispara quando o HTML básico da página foi carregado.
 * Serve para configurar o estado inicial da interface.
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. RECUPERAÇÃO DE PERFIL: Tenta buscar os dados do perfil salvo no navegador.
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se houver um perfil salvo, atualiza os elementos da Navbar (nome e foto).
    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil; 
        if (profileIcon) profileIcon.src = imagemPerfil; 
    }

    // 2. MONTAGEM DO CATÁLOGO: Seleciona o local onde os filmes serão inseridos.
    const container = document.getElementById('main-content');
    
    if (container) {
        // Percorre a lista de categorias (Ação, Comédia, etc.) vinda do data.js.
        categories.forEach(category => {
            // Para cada categoria, chama a função que cria o elemento HTML do carrossel.
            const carousel = createCarousel(category);
            // Insere o carrossel criado dentro da seção principal da página.
            container.appendChild(carousel);
        });
    }
});


/**
 * FUNCIONALIDADE DO MENU DROPDOWN
 * Controla a exibição da lista de perfis ao clicar no ícone de usuário.
 */
const profileMenu = document.getElementById('profile-menu');
const profileDropdown = document.getElementById('profile-dropdown');

if (profileMenu && profileDropdown) {
    
    // Abre ou fecha o menu ao clicar no botão de perfil.
    profileMenu.addEventListener('click', (e) => {
        e.preventDefault(); // Impede o comportamento padrão do link.
        profileDropdown.classList.toggle('show'); // Adiciona/remove a classe CSS 'show'.
    });

    // Fecha o menu se o usuário clicar em qualquer lugar fora do menu de perfil.
    document.addEventListener('click', (e) => {
        if (!profileMenu.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('show');
        }
    });

    /**
     * TROCA DE PERFIL
     * Gerencia a lógica de selecionar um novo usuário dentro do menu.
     */
    const profileOptions = document.querySelectorAll('.profile-option');
    profileOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Pega os dados (nome e imagem) definidos nos atributos 'data-' do HTML.
            const nome = option.getAttribute('data-nome');
            const imagem = option.getAttribute('data-imagem');
            
            // Salva a nova escolha no localStorage para persistir após o refresh.
            localStorage.setItem('perfilAtivoNome', nome);
            localStorage.setItem('perfilAtivoImagem', imagem);
            
            // Atualiza imediatamente os elementos da Navbar (nome e foto).
            const kidsLink = document.querySelector('.kids-link');
            const profileIcon = document.querySelector('.profile-icon');
            
            if (kidsLink) kidsLink.textContent = nome; 
            if (profileIcon) profileIcon.src = imagem; 
            
            // Estilização visual: Remove o destaque do antigo e coloca no novo.
            profileOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            // Fecha o menu.
            profileDropdown.classList.remove('show');
        });
    });

    /**
     * GERENCIAR PERFIS
     * Fecha o dropdown quando o usuário clica em "Gerenciar perfis".
     */
    const manageProfilesLink = document.querySelector('.manage-profiles');
    if (manageProfilesLink) {
        manageProfilesLink.addEventListener('click', (e) => {
            // Fecha o menu antes de navegar.
            profileDropdown.classList.remove('show');
            // Permite que o link navegue naturalmente.
        });
    }
}