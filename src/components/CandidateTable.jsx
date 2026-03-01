import React from 'react';

const CandidateTable = ({ questions, userAnswers, weights, candidates }) => {
    return (
        <div className="results-table-container">
            <table>
                <thead>
                    <tr>
                        <th>Question</th>
                        <th>Vous</th>
                        {candidates.map(c => (
                            <th key={c.id}>
                                {c.nom}
                                <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: '800' }}>
                                    {c.proximity}%
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {questions.map((q) => {
                        const isPriority = weights[q.id] > 1;
                        return (
                            <tr key={q.id} className={isPriority ? 'priority-row' : ''}>
                                <td>
                                    {q.question}
                                    {isPriority && <span className="priority-badge">★ Prioritaire</span>}
                                </td>
                                <td className={`score-cell ${userAnswers[q.id] > 0 ? 'score-pos' : userAnswers[q.id] < 0 ? 'score-neg' : 'score-neu'}`}>
                                    {userAnswers[q.id] > 0 ? `+${userAnswers[q.id]}` : userAnswers[q.id]}
                                </td>
                                {candidates.map((c) => {
                                    const pos = c.positions[q.id];
                                    return (
                                        <td key={c.id} className={`score-cell ${pos > 0 ? 'score-pos' : pos < 0 ? 'score-neg' : 'score-neu'}`}>
                                            {pos > 0 ? `+${pos}` : pos}
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default CandidateTable;
