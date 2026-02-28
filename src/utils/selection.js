/**
 * Prépare une liste ordonnée des 35 questions en alternant les thèmes pour 
 * assurer un équilibre même si l'utilisateur s'arrête tôt.
 * @param {Array} allQuestions - Liste des 35 questions.
 * @returns {Array} - Liste ordonnée (pool).
 */
export const prepareQuestionPool = (allQuestions) => {
    const byTheme = {};
    allQuestions.forEach((q) => {
        if (!byTheme[q.theme]) byTheme[q.theme] = [];
        byTheme[q.theme].push(q);
    });

    // Mélanger chaque groupe de thème
    Object.keys(byTheme).forEach(t => {
        byTheme[t].sort(() => Math.random() - 0.5);
    });

    // Mélanger l'ordre des thèmes pour le cycle
    const themes = Object.keys(byTheme).sort(() => Math.random() - 0.5);
    const pool = [];
    let hasItems = true;

    // Alterner les thèmes : T1, T2, T3... T1, T2, T3...
    while (hasItems) {
        hasItems = false;
        themes.forEach(theme => {
            if (byTheme[theme].length > 0) {
                pool.push(byTheme[theme].shift());
                hasItems = true;
            }
        });
    }

    return pool;
};
