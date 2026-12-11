// English names for the demo, used with ?lang=en.
const EN: Record<string, string> = {
  Casa: 'Home',
  'Casa demo': 'Demo home',
  'Tablet studio': 'Study tablet',
  'Kindle frigo': 'Fridge Kindle',
  'Lavastoviglie in funzione': 'Dishwasher running',
  'Lavastoviglie: manca il sale': 'Dishwasher: out of salt',
  Esco: 'Leaving',
  Buonanotte: 'Good night',
  'Spengo tutto?': 'Turn everything off?',
  Film: 'Movie',
  Soggiorno: 'Living room',
  'Luce soggiorno': 'Living room light',
  Cucina: 'Kitchen',
  Faretti: 'Spotlights',
  'Faretti cucina': 'Kitchen spotlights',
  'Luce tavolo': 'Table light',
  Lavastoviglie: 'Dishwasher',
  Studio: 'Study',
  'Ciabatta Meross': 'Meross power strip',
  'Zona notte': 'Bedrooms',
  'Luce scale': 'Stairs light',
  'Luce cameretta': 'Kids room light',
  'Luce specchio': 'Mirror light',
  'Garage e terrazzo': 'Garage and terrace',
  'Porta garage': 'Garage door',
  'Luci terrazzo': 'Terrace lights',
  'Condizionatore Bosch': 'Bosch air conditioner',
  'Tapo soggiorno': 'Tapo living room',
  'Baseus terrazzo': 'Baseus terrace',
  'Porta d’ingresso': 'Front door',
  'Finestra salotto': 'Living room window',
  'Porta-finestra cucina': 'Kitchen patio door',
  'Porta-finestra bagno': 'Bathroom patio door',
  'Movimento terrazzo': 'Terrace motion',
  'Esco dal pulsante all’ingresso': 'Leaving, from the button by the door',
  'Buonanotte (doppio clic)': 'Good night (double click)',
  'Porta o finestra aperta con allarme inserito': 'Door or window open while armed',
  'Lavastoviglie finita': 'Dishwasher done',
  'Sole in avanzo: avvisa per lavatrice': 'Spare solar: suggest the washer',
  'Pranzo: Pasta al pomodoro · Cena: Minestrone': 'Lunch: Tomato pasta · Dinner: Vegetable soup',
  Menù: 'Menu',
  Schermo: 'Screen',
  Ricarica: 'Reload',
  'Tempo rimanente': 'Time left',
  'Manca il sale': 'Out of salt',
  Latte: 'Milk',
  Pane: 'Bread',
  Detersivo: 'Detergent',
  Spesa: 'Groceries',
  Lavanderia: 'Laundry room',
  Deumidificatore: 'Dehumidifier',
  Asciugatrice: 'Dryer',
  '3,3 kWp': '3.3 kWp',
};

/** Returns a copy of `value` with every known Italian string replaced by its English name. */
export function toEnglish<T>(value: T): T {
  if (typeof value === 'string') return (EN[value] ?? value) as T;
  if (Array.isArray(value)) return value.map(toEnglish) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, toEnglish(v)])) as T;
  }
  return value;
}
