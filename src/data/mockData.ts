export interface Medicament {
  id: string;
  nom: string;
  prix: number;
  pharmacie: string;
  stock: number;
  distance: number;
  adresse: string;
}

export const medicamentsMock: Medicament[] = [
  {
    id: '1',
    nom: 'Doliprane 1000mg',
    prix: 3.50,
    pharmacie: 'Pharmacie Centrale',
    stock: 45,
    distance: 0.8,
    adresse: '15 Rue de la République, 75001 Paris'
  },
  {
    id: '2',
    nom: 'Doliprane 1000mg',
    prix: 3.20,
    pharmacie: 'Pharmacie du Quartier',
    stock: 12,
    distance: 1.2,
    adresse: '42 Avenue des Champs, 75008 Paris'
  },
  {
    id: '3',
    nom: 'Doliprane 1000mg',
    prix: 3.80,
    pharmacie: 'Pharmacie Santé Plus',
    stock: 8,
    distance: 2.1,
    adresse: '78 Boulevard Voltaire, 75011 Paris'
  },
  {
    id: '4',
    nom: 'Aspirine 500mg',
    prix: 2.90,
    pharmacie: 'Pharmacie Centrale',
    stock: 30,
    distance: 0.8,
    adresse: '15 Rue de la République, 75001 Paris'
  },
  {
    id: '5',
    nom: 'Aspirine 500mg',
    prix: 3.10,
    pharmacie: 'Pharmacie du Quartier',
    stock: 25,
    distance: 1.2,
    adresse: '42 Avenue des Champs, 75008 Paris'
  },
  {
    id: '6',
    nom: 'Ibuprofène 400mg',
    prix: 4.20,
    pharmacie: 'Pharmacie Santé Plus',
    stock: 18,
    distance: 2.1,
    adresse: '78 Boulevard Voltaire, 75011 Paris'
  },
  {
    id: '7',
    nom: 'Paracétamol 500mg',
    prix: 2.50,
    pharmacie: 'Pharmacie Centrale',
    stock: 60,
    distance: 0.8,
    adresse: '15 Rue de la République, 75001 Paris'
  },
  {
    id: '8',
    nom: 'Amoxicilline 500mg',
    prix: 5.80,
    pharmacie: 'Pharmacie du Quartier',
    stock: 5,
    distance: 1.2,
    adresse: '42 Avenue des Champs, 75008 Paris'
  }
];

export const rechercherMedicament = (terme: string): Medicament[] => {
  if (!terme.trim()) return [];
  
  const termeLower = terme.toLowerCase();
  return medicamentsMock.filter(med => 
    med.nom.toLowerCase().includes(termeLower)
  );
};
