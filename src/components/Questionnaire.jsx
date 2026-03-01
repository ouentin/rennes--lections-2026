import React, { useState } from 'react';

const Questionnaire = ({ question, onAnswer, onViewResults, progress }) => {
    const [showInfo, setShowInfo] = useState(false);
    const [isPriority, setIsPriority] = useState(false);

    const toggleInfo = () => setShowInfo(!showInfo);
    const togglePriority = () => setIsPriority(!isPriority);

    const options = [
        { label: "Très défavorable", value: -2, class: "very-bad" },
        { label: "Plutôt défavorable", value: -1, class: "bad" },
        { label: "Neutre", value: 0, class: "neutral" },
        { label: "Plutôt favorable", value: +1, class: "good" },
        { label: "Très favorable", value: +2, class: "very-good" },
    ];

    return (
        <div className="card">
            <div className="quiz-header">
                <span className="theme-tag">{question.theme}</span>
                <span className="progress-text">{progress}</span>
            </div>

            <div className="question-content">
                <h2>
                    {question.question}
                    <button
                        className="info-btn"
                        onClick={toggleInfo}
                        title="Plus d'informations neutres"
                    >
                        i
                    </button>
                </h2>

                {showInfo && question.info && (
                    <div className="info-panel">
                        <div className="info-section">
                            <span className="info-label">Contexte :</span>
                            <p>{question.info.contexte}</p>
                        </div>
                        <div className="info-grid">
                            <div className="info-section">
                                <span className="info-label">Si favorable :</span>
                                <p>{question.info.si_oui}</p>
                            </div>
                            <div className="info-section">
                                <span className="info-label">Si défavorable :</span>
                                <p>{question.info.si_non}</p>
                            </div>
                        </div>
                        <button className="secondary small" onClick={() => setShowInfo(false)}>Fermer l'info</button>
                    </div>
                )}

                <div className="weight-selector">
                    <label className="priority-toggle">
                        <input
                            type="checkbox"
                            checked={isPriority}
                            onChange={togglePriority}
                        />
                        <span className="toggle-label">Prioriser ce thème (Double importance)</span>
                    </label>
                </div>

                <div className="options-scale">
                    {options.map((opt) => (
                        <div key={opt.value} className="scale-item">
                            <button
                                className={`scale-btn ${opt.class} ${isPriority ? 'priority-active' : ''}`}
                                onClick={() => {
                                    setShowInfo(false);
                                    onAnswer(question.id, opt.value, isPriority ? 2 : 1);
                                    setIsPriority(false); // Reset for next question
                                }}
                            >
                                {opt.value > 0 ? `+${opt.value}` : opt.value}
                            </button>
                            <div className="lbl">{opt.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="quiz-footer">
                <button className="secondary" onClick={onViewResults}>
                    Voir les résultats partiels
                </button>
            </div>
        </div>
    );
};

export default Questionnaire;
