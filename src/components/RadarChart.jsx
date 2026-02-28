import React from 'react';

const themes = [
    "Logement", "Sécurité", "Mobilité", "Écologie", "Urbanisme",
    "Culture", "Éducation", "Économie", "Social", "Gouvernance", "Cadre de vie"
];

const RadarChart = ({ questions, userAnswers, candidates }) => {
    const size = 350;
    const center = size / 2;
    const radius = size * 0.35;
    const angleStep = (Math.PI * 2) / themes.length;

    // Calculer les moyennes par thème pour l'utilisateur
    const getThemeAverages = (answers) => {
        const scores = {};
        themes.forEach(t => scores[t] = { sum: 0, count: 0 });

        questions.forEach(q => {
            const val = answers[q.id];
            if (val !== undefined) {
                scores[q.theme].sum += val;
                scores[q.theme].count += 1;
            }
        });

        return themes.map(t => {
            const avg = scores[t].count > 0 ? scores[t].sum / scores[t].count : 0;
            // Normaliser de -2/+2 vers 0/1 pour le rayon
            return (avg + 2) / 4;
        });
    };

    const userAverages = getThemeAverages(userAnswers);

    const getPath = (averages, stroke, fill) => {
        const points = averages.map((avg, i) => {
            const r = avg * radius;
            const x = center + Math.cos(i * angleStep - Math.PI / 2) * r;
            const y = center + Math.sin(i * angleStep - Math.PI / 2) * r;
            return `${x},${y}`;
        });
        return (
            <polygon
                points={points.join(' ')}
                fill={fill}
                stroke={stroke}
                strokeWidth="2"
                fillOpacity="0.4"
            />
        );
    };

    return (
        <div className="radar-container" style={{ margin: '2rem 0', background: '#f8fafc', borderRadius: '1rem', padding: '1rem' }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ maxWidth: '100%' }}>
                {/* Cercles de fond */}
                {[0.25, 0.5, 0.75, 1].map((r) => (
                    <circle
                        key={r}
                        cx={center}
                        cy={center}
                        r={radius * r}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeDasharray="4"
                    />
                ))}
                {/* Axes et labels */}
                {themes.map((theme, i) => {
                    const x = center + Math.cos(i * angleStep - Math.PI / 2) * radius;
                    const y = center + Math.sin(i * angleStep - Math.PI / 2) * radius;
                    const labelDist = radius + 25;
                    const lx = center + Math.cos(i * angleStep - Math.PI / 2) * labelDist;
                    const ly = center + Math.sin(i * angleStep - Math.PI / 2) * labelDist;

                    return (
                        <g key={theme}>
                            <line x1={center} y1={center} x2={x} y2={y} stroke="#e2e8f0" />
                            <text
                                x={lx}
                                y={ly}
                                fontSize="9"
                                fontWeight="600"
                                textAnchor="middle"
                                alignmentBaseline="middle"
                                fill="#64748b"
                            >
                                {theme}
                            </text>
                        </g>
                    );
                })}
                {/* Polygone Utilisateur */}
                {getPath(userAverages, "#3498db", "rgba(52, 152, 219, 0.2)")}
            </svg>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#64748b', marginTop: '-1rem' }}>
                <span style={{ display: 'inline-block', width: '10px', height: '10px', background: 'rgba(52, 152, 219, 0.5)', marginRight: '5px' }}></span>
                Vos positions (moyenne par thème)
            </div>
        </div>
    );
};

export default RadarChart;
