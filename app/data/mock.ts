export type Position = 'GK' | 'DF' | 'MF' | 'FW';

export type Player = {
  id: string;
  name: string;
  club: string;
  position: Position;
  number: number;
};

export type Tier = {
  id: string;
  name: string;
  color: string;
  playerIds: string[];
};

export const initialTiers: Tier[] = [
  { id: 'tier-s', name: 'S', color: '#ff7f7f', playerIds: [] },
  { id: 'tier-a', name: 'A', color: '#ffbf7f', playerIds: [] },
  { id: 'tier-b', name: 'B', color: '#ffdf7f', playerIds: [] },
  { id: 'tier-c', name: 'C', color: '#bfff7f', playerIds: [] },
  { id: 'tier-d', name: 'D', color: '#7fbfff', playerIds: [] },
];

export const players: Player[] = [
  // Сборная Польши
  {
    id: 'p-lewandowski',
    name: 'Robert Lewandowski',
    club: 'FC Barcelona',
    position: 'FW',
    number: 9,
  },
  { id: 'p-zielinski', name: 'Piotr Zieliński', club: 'Inter', position: 'MF', number: 20 },
  { id: 'p-kiwior', name: 'Jakub Kiwior', club: 'FC Porto', position: 'DF', number: 14 },
  { id: 'p-bednarek', name: 'Jan Bednarek', club: 'FC Porto', position: 'DF', number: 5 },
  { id: 'p-cash', name: 'Matty Cash', club: 'Aston Villa', position: 'DF', number: 2 },
  { id: 'p-zalewski', name: 'Nicola Zalewski', club: 'Atalanta', position: 'MF', number: 21 },
  {
    id: 'p-szymanski',
    name: 'Sebastian Szymański',
    club: 'Fenerbahçe',
    position: 'MF',
    number: 19,
  },
  {
    id: 'p-frankowski',
    name: 'Przemysław Frankowski',
    club: 'Galatasaray',
    position: 'DF',
    number: 19,
  },
  { id: 'p-moder', name: 'Jakub Moder', club: 'Feyenoord', position: 'MF', number: 8 },
  { id: 'p-swiderski', name: 'Karol Świderski', club: 'Panathinaikos', position: 'FW', number: 11 },
  { id: 'p-urbanski', name: 'Kacper Urbański', club: 'Bologna', position: 'MF', number: 10 },
  { id: 'p-skoras', name: 'Michał Skóraś', club: 'Club Brugge', position: 'FW', number: 7 },
  { id: 'p-grabara', name: 'Kamil Grabara', club: 'VfL Wolfsburg', position: 'GK', number: 1 },
  { id: 'p-bulka', name: 'Marcin Bułka', club: 'Neom SC', position: 'GK', number: 12 },

  // Ekstraklasa
  { id: 'p-ishak', name: 'Mikael Ishak', club: 'Lech Poznań', position: 'FW', number: 9 },
  {
    id: 'p-pululu',
    name: 'Afimico Pululu',
    club: 'Jagiellonia Białystok',
    position: 'FW',
    number: 10,
  },
  { id: 'p-imaz', name: 'Jesús Imaz', club: 'Jagiellonia Białystok', position: 'MF', number: 11 },
  {
    id: 'p-kapustka',
    name: 'Bartosz Kapustka',
    club: 'Legia Warszawa',
    position: 'MF',
    number: 67,
  },
  { id: 'p-wszolek', name: 'Paweł Wszołek', club: 'Legia Warszawa', position: 'DF', number: 7 },
  { id: 'p-lopez', name: 'Ivi López', club: 'Raków Częstochowa', position: 'MF', number: 10 },
];

export const playersMap = new Map(
  players.map((player) => {
    return [player.id, player];
  }),
);
