import { Evenement } from '../modele/evenement';

export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Angular',
    description: 'Initiation au développement web avec Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2026-12-05T14:00:00'),
    lieu: 'Salle A12',
    capacite: 20,
    placesReservees: 8,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence Cybersécurité',
    description: 'Découverte des métiers de la cybersécurité.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2026-12-12T10:00:00'),
    lieu: 'Amphi B',
    capacite: 40,
    placesReservees: 40,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Compétition de programmation',
    description: 'Concours de programmation entre étudiants.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2026-12-15T09:00:00'),
    lieu: 'Laboratoire 3',
    capacite: 30,
    placesReservees: 29,
    gratuit: false
  },
  {
    id: 4,
    titre: 'Sortie culturelle à Carthage',
    description: 'Visite des sites historiques de Carthage.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2026-11-10T08:00:00'),
    lieu: 'Carthage',
    capacite: 35,
    placesReservees: 20,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier Robotique',
    description: 'Construction et programmation de robots.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date('2026-12-18T13:00:00'),
    lieu: 'Laboratoire Robotique',
    capacite: 25,
    placesReservees: 10,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Conférence Entrepreneuriat',
    description: 'Comment créer sa première entreprise.',
    categorie: 'conference',
    club: 'Club Entrepreneuriat',
    date: new Date('2026-12-20T15:00:00'),
    lieu: 'Amphi A',
    capacite: 100,
    placesReservees: 45,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Tournoi de football',
    description: 'Compétition sportive entre les clubs étudiants.',
    categorie: 'competition',
    club: 'Club Sport',
    date: new Date('2026-12-22T09:00:00'),
    lieu: 'Terrain de sport',
    capacite: 50,
    placesReservees: 32,
    gratuit: false
  },
  {
    id: 8,
    titre: 'Sortie à Sidi Bou Saïd',
    description: 'Découverte du village avec les étudiants.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2026-12-24T08:30:00'),
    lieu: 'Sidi Bou Saïd',
    capacite: 40,
    placesReservees: 15,
    gratuit: true
  }
];