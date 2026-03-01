/**
 * Calcule la distance euclidienne pondérée entre deux vecteurs de positions.
 * @param {Object} userPositions - Les réponses de l'utilisateur { "1": value, ... }
 * @param {Object} candidatePositions - Les positions du candidat { "1": value, ... }
 * @param {Object} weights - Les poids par question { "1": 1 or 2, ... }
 * @returns {number} - Score de proximité entre 0 et 100
 */
export const calculateProximity = (userPositions, candidatePositions, weights = {}) => {
    let weightedSumOfSquares = 0;
    let maxWeightedDistanceSquared = 0;
    const sessionQuestionIds = Object.keys(userPositions);

    if (sessionQuestionIds.length === 0) return 0;

    sessionQuestionIds.forEach((id) => {
        const u = userPositions[id];
        const c = candidatePositions[id];
        const w = weights[id] || 1; // Poids par défaut de 1

        weightedSumOfSquares += w * Math.pow(u - c, 2);
        // Max diff is 4, so max square is 16
        maxWeightedDistanceSquared += w * Math.pow(4, 2);
    });

    const distance = Math.sqrt(weightedSumOfSquares);
    const maxDistance = Math.sqrt(maxWeightedDistanceSquared);

    if (maxDistance === 0) return 0;

    const score = (1 - distance / maxDistance) * 100;
    return Math.round(score);
};

/**
 * Trie les candidats par proximité pondérée.
 */
export const rankCandidates = (userPositions, candidates, weights = {}) => {
    return candidates
        .map((candidate) => ({
            ...candidate,
            proximity: calculateProximity(userPositions, candidate.positions, weights),
        }))
        .sort((a, b) => b.proximity - a.proximity);
};
