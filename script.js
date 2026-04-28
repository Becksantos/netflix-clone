// Detecta a preferência de tema do usuário
const htmlElement = document.documentElement;
const themeToggleButton = document.getElementById('theme-toggle');

// Função para aplicar o tema
function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateButtonText(theme);
}

// Função para atualizar o texto do botão
function updateButtonText(theme) {
    if (themeToggleButton) {
        const icon = theme === 'dark' ? '☀️' : '🌙';
        themeToggleButton.textContent = icon;
    }
}

// Função para obter o tema salvo ou usar a preferência do sistema
function getInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        return savedTheme;
    }
    
    // Verifica a preferência de tema do sistema operacional
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
    }
    
    return 'dark'; // padrão
}

// Inicializa o tema
const initialTheme = getInitialTheme();
applyTheme(initialTheme);

// Evento de clique para alternar o tema
if (themeToggleButton) {
    themeToggleButton.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}

// Monitora as mudanças de preferência do sistema
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
}
