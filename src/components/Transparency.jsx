import React from 'react';

const Transparency = () => {
    return (
        <div className="card transparency-page">
            <h1>Transparence & Méthodologie</h1>

            <section>
                <h2>🎯 Pourquoi cet outil ?</h2>
                <p>
                    Ce comparateur a été créé pour aider les habitants de Rennes à mieux comprendre les positions des différentes listes candidates aux élections municipales 2026.
                </p>
                <p>
                    Il ne vise pas à influencer un vote, mais à rendre les programmes plus lisibles et comparables. L’objectif est simple : permettre à chacun de visualiser les proximités et écarts entre ses propres priorités et les propositions des candidats.
                </p>
            </section>

            <section>
                <h2>⚖️ Neutralité politique</h2>
                <p>Cet outil est strictement indépendant :</p>
                <ul>
                    <li>Il ne soutient aucun candidat.</li>
                    <li>Il n’est financé par aucun parti.</li>
                    <li>Il n’est affilié à aucune organisation politique.</li>
                    <li>Il n’intègre aucune pondération liée aux intentions de vote ou aux sondages.</li>
                </ul>
                <p>
                    Toutes les listes officiellement déposées en préfecture sont intégrées, sans distinction. Chaque candidat est analysé selon la même méthodologie, avec la même profondeur et la même grille de lecture.
                </p>
            </section>

            <section>
                <h2>📊 Méthodologie générale</h2>
                <p>Les positions des candidats sont analysées à partir des programmes officiels, des prises de parole publiques et des documents de campagne.</p>
                <p>
                    Chaque thème est positionné sur une échelle allant de -2 (opposition forte) à +2 (position très affirmée). Le score affiché correspond à l’écart entre vos réponses et les positions estimées des candidats. Plus l’écart est faible, plus la compatibilité est élevée.
                </p>
            </section>

            <section>
                <h2>🔐 Données & vie privée</h2>
                <p>Cet outil ne demande aucune création de compte, ne collecte pas vos réponses, ne stocke pas vos résultats et ne suit pas votre navigation. Vos réponses sont traitées localement dans votre session.</p>
            </section>

            <section>
                <h2>🧠 Limites de l’outil</h2>
                <p>
                    Ce comparateur est un outil d’aide à la réflexion. Il ne remplace pas la lecture des programmes complets ou votre jugement citoyen. Les positions peuvent évoluer durant la campagne.
                </p>
            </section>

            <hr style={{ margin: '3rem 0', border: 'none', borderTop: '2px dashed var(--border)' }} />

            <h1 id="audit">Audit – Système de calcul des scores</h1>

            <section>
                <h2>1. L’échelle utilisée (-2 à +2)</h2>
                <p>Le système repose sur un positionnement idéologique en 5 points :</p>
                <ul>
                    <li><strong>-2 (Très défavorable)</strong> : Opposition ferme.</li>
                    <li><strong>-1 (Plutôt défavorable)</strong> : Réserve ou priorité faible.</li>
                    <li><strong>0 (Neutre)</strong> : Pas de position tranchée.</li>
                    <li><strong>+1 (Plutôt favorable)</strong> : Accord de principe.</li>
                    <li><strong>+2 (Très favorable)</strong> : Soutien fort ou mesure phare.</li>
                </ul>
            </section>

            <section>
                <h2>2. Le calcul de l’écart</h2>
                <p>L'écart entre l'utilisateur (U) et un candidat (C) pour une question (i) est <code>d_i = U_i - C_i</code>.</p>
                <p><strong>Exemple :</strong> Si vous êtes "Très favorable" (+2) et le candidat est "Neutre" (0), l'écart est 2. S'il est "Très défavorable" (-2), l'écart est maximal (4).</p>
            </section>

            <section>
                <h2>3. La pondération par importance</h2>
                <p>Si vous cochez "Prioriser ce thème", le poids (w_i) passe à 2 (sinon 1).</p>
                <p><code>Somme_pondérée = Σ [ w_i * (U_i - C_i)² ]</code></p>
            </section>

            <section>
                <h2>4. Le calcul du score final global</h2>
                <p>Le score de compatibilité final est une transformation de la <strong>Distance Euclidienne Pondérée</strong> :</p>
                <p><code>Score % = (1 - [ √Σ w_i(U_i-C_i)² / √Σ w_i(4)² ]) * 100</code></p>
                <p>Le score est normalisé par la distance maximale possible pour garantir un résultat entre 0% et 100%.</p>
            </section>

            <section>
                <h2>5. Cas particuliers & Hypothèses</h2>
                <ul>
                    <li><strong>Positions Neutres :</strong> Un utilisateur neutre sera mathématiquement plus proche d'un candidat neutre que d'un candidat tranché.</li>
                    <li><strong>Hypothèse de linéarité :</strong> Le modèle suppose que les écarts entre chaque point de l'échelle ont la même importance mathématique.</li>
                </ul>
            </section>

            <div className="alert-box">
                <strong>Note finale :</strong> Ce système vise à donner une tendance de proximité programmatique. Il ne donne aucune consigne de vote et n’indique pas “pour qui voter”.
            </div>
        </div>
    );
};

export default Transparency;
