import React from 'react';

const Intro = ({ onStart }) => {
    return (
        <div className="card">
            <h1>Élections Municipales Rennes 2026</h1>
            <h2>Comparateur de positions</h2>
            <p>
                Cet outil vous permet de comparer vos opinions sur les enjeux locaux rennais avec les positions
                officielles (ou pressenties) des candidats et listes déclarés pour les élections municipales de 2026.
            </p>
            <div style={{ margin: '2rem 0', padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem', borderLeft: '4px solid #3498db' }}>
                <p style={{ margin: 0, fontWeight: 600 }}>Engagement de neutralité :</p>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                    Cette application ne fournit aucune recommandation de vote. Elle utilise une méthode
                    mathématique transparente (enjeu par enjeu) pour mesurer la similarité de vos positions.
                </p>
            </div>
            <p>
                Le questionnaire comporte <strong>plusieurs questions</strong> réparties sur différents thèmes :
                logement, sécurité, mobilité, écologie, culture, gouvernance et social.
            </p>
            <div className="button-group">
                <button onClick={onStart}>Démarrer le questionnaire</button>
            </div>
        </div>
    );
};

export default Intro;
