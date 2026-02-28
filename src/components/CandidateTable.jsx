import React from 'react';

const CandidateTable = ({ questions, userAnswers, candidates }) => {
    return (
        <div className="results-table-container">
            <table>
                <thead>
                    <tr>
                        <th>Question</th>
                        <th>Vous</th>
                        {candidates.map(c => <th key={c.id}>{c.nom}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {questions.map((q) => (
                        <tr key={q.id}>
                            <td>{q.text}</td>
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
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CandidateTable;
