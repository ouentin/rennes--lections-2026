export const questions = [
  {
    id: 1,
    theme: "LOGEMENT",
    text: "Faut-il plafonner les loyers privés à Rennes ?",
    info: {
      contexte: "Rennes connaît une tension locative importante avec une hausse des loyers ces dernières années.",
      si_oui: "Les loyers pourraient être limités à un montant maximum selon des critères définis par la collectivité.",
      si_non: "Les loyers continueraient d’être fixés librement par le marché, dans le cadre légal national existant."
    }
  },
  {
    id: 2,
    theme: "LOGEMENT",
    text: "Faut-il réquisitionner les logements vacants ?",
    info: {
      contexte: "Certains logements restent inoccupés alors que la demande est forte.",
      si_oui: "Des logements vacants pourraient être temporairement mobilisés pour loger des ménages.",
      si_non: "La mobilisation des logements dépendrait uniquement de démarches volontaires des propriétaires."
    }
  },
  {
    id: 3,
    theme: "LOGEMENT",
    text: "Faut-il augmenter fortement la part de logements sociaux ?",
    info: {
      contexte: "La part de logements sociaux à Rennes dépasse déjà le seuil légal national.",
      si_oui: "De nouveaux programmes pourraient augmenter cette proportion.",
      si_non: "La politique actuelle serait maintenue sans accélération spécifique."
    }
  },
  {
    id: 4,
    theme: "LOGEMENT",
    text: "Faut-il encadrer davantage les locations type Airbnb ?",
    info: {
      contexte: "Les locations de courte durée peuvent réduire l’offre locative classique.",
      si_oui: "Des restrictions plus fortes pourraient limiter leur nombre ou leur durée.",
      si_non: "Le cadre actuel resterait inchangé."
    }
  },
  {
    id: 5,
    theme: "SÉCURITÉ",
    text: "Faut-il augmenter les effectifs de police municipale ?",
    info: {
      contexte: "La sécurité municipale relève en partie des décisions locales.",
      si_oui: "Les effectifs pourraient être renforcés pour accroître la présence sur le terrain.",
      si_non: "Les effectifs actuels seraient maintenus."
    }
  },
  {
    id: 6,
    theme: "SÉCURITÉ",
    text: "Faut-il étendre la vidéoprotection ?",
    info: {
      contexte: "Des caméras sont déjà présentes dans certains quartiers.",
      si_oui: "De nouvelles zones pourraient être équipées.",
      si_non: "Le périmètre actuel resterait identique."
    }
  },
  {
    id: 7,
    theme: "SÉCURITÉ",
    text: "Faut-il autoriser l’armement de la police municipale ?",
    info: {
      contexte: "Certaines communes françaises ont choisi d’armer leur police municipale, d’autres non.",
      si_oui: "Les agents pourraient être équipés d’armes à feu selon la réglementation.",
      si_non: "La police municipale resterait non armée."
    }
  },
  {
    id: 8,
    theme: "MOBILITÉ",
    text: "Faut-il réduire la place de la voiture en centre-ville ?",
    info: {
      contexte: "La mobilité urbaine fait l’objet de débats entre accessibilité et transition écologique.",
      si_oui: "Certaines zones pourraient devenir plus piétonnes ou restreintes aux voitures.",
      si_non: "L’organisation actuelle de circulation serait maintenue."
    }
  },
  {
    id: 9,
    theme: "MOBILITÉ",
    text: "Faut-il instaurer la gratuité des transports pour certaines catégories ?",
    info: {
      contexte: "Certaines villes françaises ont instauré une gratuité partielle ou totale.",
      si_oui: "Certains publics pourraient bénéficier de transports sans coût direct.",
      si_non: "La tarification actuelle resterait en vigueur."
    }
  },
  {
    id: 10,
    theme: "MOBILITÉ",
    text: "Faut-il développer massivement les pistes cyclables ?",
    info: {
      contexte: "Le réseau cyclable rennais s’est développé ces dernières années.",
      si_oui: "De nouveaux aménagements pourraient accélérer cette dynamique.",
      si_non: "Le rythme actuel serait maintenu."
    }
  },
  {
    id: 11,
    theme: "ÉCOLOGIE",
    text: "Faut-il accélérer la rénovation énergétique des bâtiments ?",
    info: {
      contexte: "Les bâtiments représentent une part importante des émissions locales.",
      si_oui: "La ville pourrait investir davantage dans l’isolation et la modernisation énergétique.",
      si_non: "Les politiques actuelles seraient poursuivies sans intensification."
    }
  },
  {
    id: 12,
    theme: "ÉCOLOGIE",
    text: "Faut-il limiter fortement les nouvelles constructions sur zones naturelles ?",
    info: {
      contexte: "L’expansion urbaine entre en tension avec la préservation des espaces naturels.",
      si_oui: "Les nouvelles constructions pourraient être restreintes sur certains terrains.",
      si_non: "L’urbanisation suivrait les plans actuels."
    }
  },
  {
    id: 13,
    theme: "ÉCOLOGIE",
    text: "Faut-il créer davantage de zones piétonnes ?",
    info: {
      contexte: "Les zones piétonnes visent à réduire trafic et nuisances.",
      si_oui: "Le centre-ville pourrait s’élargir en espaces sans voiture.",
      si_non: "Le périmètre actuel serait conservé."
    }
  },
  {
    id: 14,
    theme: "CULTURE",
    text: "Faut-il augmenter le budget culturel municipal ?",
    info: {
      contexte: "La culture représente une part du budget municipal.",
      si_oui: "Des subventions ou événements supplémentaires pourraient être financés.",
      si_non: "Les niveaux actuels seraient maintenus."
    }
  },
  {
    id: 15,
    theme: "CULTURE",
    text: "Faut-il soutenir davantage les tiers-lieux et espaces culturels participatifs ?",
    info: {
      contexte: "Les tiers-lieux regroupent activités culturelles, sociales et collaboratives.",
      si_oui: "La ville pourrait faciliter leur développement via subventions ou mise à disposition d’espaces.",
      si_non: "Le soutien resterait au niveau actuel."
    }
  },
  {
    id: 16,
    theme: "GOUVERNANCE",
    text: "Faut-il augmenter la part du budget participatif ?",
    info: {
      contexte: "Une partie du budget est déjà soumise au vote des habitants.",
      si_oui: "Cette part pourrait augmenter.",
      si_non: "Le mécanisme resterait inchangé."
    }
  },
  {
    id: 17,
    theme: "GOUVERNANCE",
    text: "Faut-il créer des référendums locaux réguliers ?",
    info: {
      contexte: "La consultation citoyenne peut prendre différentes formes.",
      si_oui: "Des votes locaux réguliers pourraient être instaurés.",
      si_non: "La démocratie locale continuerait via les dispositifs existants."
    }
  },
  {
    id: 18,
    theme: "SOCIAL",
    text: "Faut-il renforcer les aides municipales pour les étudiants ?",
    info: {
      contexte: "Rennes accueille une importante population étudiante.",
      si_oui: "Des dispositifs municipaux supplémentaires pourraient être créés.",
      si_non: "Les aides actuelles seraient maintenus."
    }
  },
  {
    id: 19,
    theme: "SOCIAL",
    text: "Faut-il conditionner certaines aides sociales à des critères stricts ?",
    info: {
      contexte: "Les critères d’attribution peuvent varier selon les choix politiques locaux.",
      si_oui: "Des conditions supplémentaires pourraient être instaurées.",
      si_non: "Les critères actuels resteraient en place."
    }
  },
  {
    id: 20,
    theme: "SOCIAL",
    text: "Faut-il augmenter la fiscalité locale pour financer des services publics ?",
    info: {
      contexte: "Les recettes municipales proviennent notamment des impôts locaux.",
      si_oui: "Les ressources budgétaires pourraient augmenter pour financer des projets.",
      si_non: "Les taux actuels seraient maintenus."
    }
  },
];
