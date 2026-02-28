/**
 * Calcule la distance euclidienne entre deux vecteurs de positions.
 * @param {Object} userPositions - Les réponses de l'utilisateur { "1": value, ... }
 * @param {Object} candidatePositions - Les positions du candidat { "1": value, ... }
 * @returns {number} - Score de proximité entre 0 et 100
 */
export const calculateProximity = (userPositions, candidatePositions) => {
    let sumOfSquares = 0;
    const sessionQuestionIds = Object.keys(userPositions);
    const numQuestions = sessionQuestionIds.length;

    sessionQuestionIds.forEach((id) => {
        const u = userPositions[id];
        const c = candidatePositions[id];
        sumOfSquares += Math.pow(u - c, 2);
    });

    const distance = Math.sqrt(sumOfSquares);

    // La distance maximale possible est sqrt(nb_questions * (max_diff^2))
    // Ici max_diff = 4 (de -2 à +2)
    const maxDistance = Math.sqrt(numQuestions * Math.pow(4, 2));

    const score = (1 - distance / maxDistance) * 100;
    return Math.round(score);
};

/**
 * Trie les candidats par proximité.
 */
export const rankCandidates = (userPositions, candidates) => {
    return candidates
        .map((candidate) => ({
            ...candidate,
            proximity: calculateProximity(userPositions, candidate.positions),
        }))
        .sort((a, b) => b.proximity - a.proximity);
};
