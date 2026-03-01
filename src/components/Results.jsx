import React from 'react';
import { rankCandidates } from '../utils/scoring';
import CandidateTable from './CandidateTable';
import RadarChart from './RadarChart';

const Results = ({ questions, userAnswers, weights, candidates, onReset, isPartial }) => {
    const ranked = rankCandidates(userAnswers, candidates, weights);
    const count = Object.keys(userAnswers).length;

    return (
        <div>
            <div className="card">
                <h1>{isPartial ? 'Résultats Partiels' : 'Vos Résultats'}</h1>
                <p>
                    {isPartial
                        ? `Voici votre profil basé sur vos ${count} premières réponses. Le classement s'affine à chaque nouvelle réponse.`
                        : `Félicitations ! Vous avez répondu aux 35 questions. Voici votre proximité finale avec les candidats.`}
                </p>

                {count > 0 ? (
                    <>
                        <RadarChart
                            questions={questions}
                            userAnswers={userAnswers}
                            candidates={candidates}
                        />

                        <div className="candidate-rank">
                            {ranked.map((c) => (
                                <div key={c.id} className="candidate-card">
                                    <div className="candidate-info">
                                        <h3 style={{ margin: 0 }}>{c.nom}</h3>
                                        <p style={{ margin: 0, fontSize: '0.8rem' }}>{c.liste}</p>
                                    </div>
                                    <div className="proximity-score">{c.proximity}%</div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc', borderRadius: '1rem' }}>
                        Répondez à au moins une question pour voir les résultats.
                    </div>
                )}

                <div className="button-group" style={{ marginTop: '2rem' }}>
                    <button className="secondary" onClick={onReset}>Recommencer à zéro</button>
                </div>
            </div>

            {count > 0 && (
                <div className="card" style={{ marginTop: '2rem' }}>
                    <h2>Détail des positions</h2>
                    <p>Comparaison de vos {count} réponses avec les positions officielles des candidats.</p>
                    <div className="results-table-container">
                        <CandidateTable questions={questions} userAnswers={userAnswers} weights={weights} candidates={ranked} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Results;
