// Funções auxiliares usadas pelos componentes do catálogo.

export function getYouTubeId(url) {
    // Extrai o ID do vídeo a partir de uma URL do YouTube.
    // Suporta tanto o formato youtu.be/<id> quanto watch?v=<id>.
    if (!url) return "7RUA0IOfar8"; // Vídeo de reserva caso a URL esteja ausente.
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop();
}

export function getRandomMatchScore() {
    // Gera uma porcentagem de relevância aleatória entre 80 e 99.
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    // Se o item já tiver progresso, exibe um rótulo de temporadas.
    // Caso contrário, mostra uma duração de filme simulada.
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    // Retorna um selo de idade aleatório usado no card.
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
