import { KitchenState, ProductionEntry, RecipeItem } from '../types/kitchen';

export const CURRENT_CATALOG_REV = '30';

export const DEPRECATED_RECIPE_IDS = new Set<string>([
  'rec-caliente-setas-minimo-relleno',
]);

export const REFRESH_CATALOG_RECIPE_IDS = new Set<string>([
  'rec-base-shiitake-marinado',
  'rec-caliente-takokorokke',
]);

export const CATALOG_RECIPES: RecipeItem[] = [
  {
    id: 'rec-salsa-teriyaki',
    name: 'Teriyaki',
    category: 'Salsas',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-teriyaki-1', name: 'Salsa de soja', amount: '3 L' },
      { id: 'ing-teriyaki-2', name: 'Agua (reservar una parte para maicena)', amount: '750 ml' },
      { id: 'ing-teriyaki-3', name: 'Vino', amount: '750 ml' },
      {
        id: 'ing-teriyaki-4',
        name: 'Azúcar blanco (mitad por miel si hay)',
        amount: '2,25 kg',
      },
      { id: 'ing-teriyaki-5', name: 'Maicena', amount: '160 g' },
    ],
    steps: [
      {
        id: 'st-teriyaki-1',
        instruction:
          'Reservar un poco del agua para la maicena. Echar en una olla la salsa de soja, el resto del agua, el vino y el azúcar blanco (sustituir la mitad por miel si hay).',
      },
      {
        id: 'st-teriyaki-2',
        instruction: 'Mezclar bien en el fuego y dejar cocer.',
        timerMinutes: 15,
      },
      {
        id: 'st-teriyaki-3',
        instruction:
          'Disolver los 160 g de maicena en el agua reservada sin grumos, añadir a la olla y dejar que espese.',
      },
      {
        id: 'st-teriyaki-4',
        instruction: 'Una vez frío, embolsar, poner fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-gyudon',
    name: 'Salsa gyu-don (concentrado)',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-gyudon-1', name: 'Salsa de soja', amount: '200 ml' },
      { id: 'ing-gyudon-2', name: 'Mirin', amount: '200 ml' },
      { id: 'ing-gyudon-3', name: 'Sake', amount: '100 ml' },
      { id: 'ing-gyudon-4', name: 'Azúcar', amount: '2 cucharadas soperas' },
    ],
    steps: [
      {
        id: 'st-gyudon-1',
        instruction:
          'Echar en una olla la salsa de soja, el mirin, el sake y las 2 cucharadas soperas de azúcar.',
      },
      {
        id: 'st-gyudon-2',
        instruction: 'Cocinar a fuego medio para unificar los ingredientes.',
        timerMinutes: 10,
      },
      {
        id: 'st-gyudon-3',
        instruction:
          'Cuando enfríe, pasar a un biberón, poner fecha y guardar en la nevera o en el tapero.',
      },
    ],
  },
  {
    id: 'rec-salsa-chasu',
    name: 'Salsa Chasū',
    category: 'Salsas',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-chasu-1', name: 'Salsa de soja', amount: '600 ml' },
      { id: 'ing-chasu-2', name: 'Sake', amount: '400 ml' },
      { id: 'ing-chasu-3', name: 'Mirin', amount: '400 ml' },
      { id: 'ing-chasu-4', name: 'Salsa de ostras', amount: '30 ml' },
      { id: 'ing-chasu-5', name: 'Azúcar', amount: '300 g' },
      { id: 'ing-chasu-6', name: 'Jengibre en láminas (sin pelar)', amount: '100 g' },
      { id: 'ing-chasu-7', name: 'Cabeza de ajo (cortada por la mitad)', amount: '1 ud' },
      { id: 'ing-chasu-8', name: 'Clavos', amount: '4 uds' },
      { id: 'ing-chasu-9', name: 'Anís estrellado', amount: '2 uds' },
    ],
    steps: [
      {
        id: 'st-chasu-1',
        instruction:
          'Cortar los 100 g de jengibre en láminas (no hace falta pelarlo) y cortar la cabeza de ajo por la mitad.',
      },
      {
        id: 'st-chasu-2',
        instruction:
          'Poner todos los ingredientes en una olla: soja, sake, mirin, salsa de ostras, azúcar, jengibre, ajo, 4 clavos y 2 anises estrellados.',
      },
      {
        id: 'st-chasu-3',
        instruction: 'Cocer a fuego fuerte durante 20 minutos.',
        timerMinutes: 20,
      },
      {
        id: 'st-chasu-4',
        instruction:
          'Una vez frío, embolsar, escribir nombre y fecha, y guardar en el congelador.',
      },
    ],
  },
  {
    id: 'rec-salsa-miso',
    name: 'Salsa miso',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-miso-1', name: 'Pasta de miso', amount: '500 g' },
      { id: 'ing-miso-2', name: 'Mirin', amount: '200 ml' },
      { id: 'ing-miso-3', name: 'Sake', amount: '100 ml' },
      { id: 'ing-miso-4', name: 'Azúcar', amount: '250 g' },
    ],
    steps: [
      {
        id: 'st-miso-1',
        instruction:
          'Poner los 500 g de pasta de miso, 200 ml de mirin, 100 ml de sake y 250 g de azúcar en la Thermomix (o en olla).',
      },
      {
        id: 'st-miso-2',
        instruction: 'En Thermomix: programar 30 minutos a 100 °C, velocidad 1.',
        timerMinutes: 30,
      },
      {
        id: 'st-miso-3',
        instruction:
          'Si se hace en olla: fuego lento removiendo muy seguido. CUIDADO: se pega con facilidad y puede saltar y quemar.',
      },
    ],
  },
  {
    id: 'rec-salsa-soyu-dashi',
    name: 'Soyu-dashi (soja para mesas)',
    category: 'Salsas',
    unit: 'Tuppers',
    dailyTarget: 1,
    shelfLifeDays: 5,
    activeInShift: true,
    ingredients: [
      { id: 'ing-soyu-1', name: 'Agua', amount: '3 L' },
      { id: 'ing-soyu-2', name: 'Dashi en polvo', amount: '1 cucharada sopera' },
      { id: 'ing-soyu-3', name: 'Alga kombu', amount: '1 trozo' },
      { id: 'ing-soyu-4', name: 'Salsa de soja', amount: '2 L' },
      { id: 'ing-soyu-5', name: 'Mirin', amount: '500 ml' },
    ],
    steps: [
      {
        id: 'st-soyu-1',
        instruction:
          'Poner en una olla 3 L de agua, 1 cucharada sopera de dashi en polvo y 1 trozo de alga kombu.',
      },
      {
        id: 'st-soyu-2',
        instruction:
          'Calentar hasta que esté caliente y el dashi bien disuelto. IMPORTANTE: NO DEBE HERVIR.',
      },
      {
        id: 'st-soyu-3',
        instruction: 'Añadir 2 L de salsa de soja y 500 ml de mirin, y retirar del fuego.',
      },
      {
        id: 'st-soyu-4',
        instruction: 'Pasar a nevera o abatidor hasta que esté bien frío.',
      },
      {
        id: 'st-soyu-5',
        instruction:
          'Rellenar el táper de soja de mesas SIEMPRE LIMPIO y etiquetar con fecha (caducidad 5 días). PROHIBIDO mezclar con lo que haya sobrado.',
      },
    ],
  },
  {
    id: 'rec-salsa-yuzuteriyaki',
    name: 'Yuzuteriyaki',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-yuzuteriyaki-1', name: 'Salsa Teriyaki ya hecha', amount: '600 ml' },
      { id: 'ing-yuzuteriyaki-2', name: 'Yuzukosho', amount: '2 g' },
      { id: 'ing-yuzuteriyaki-3', name: 'Agua (solo si está muy espesa)', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-yuzuteriyaki-1',
        instruction: 'Coger 600 ml de salsa Teriyaki ya hecha y ponerla en un bol.',
      },
      {
        id: 'st-yuzuteriyaki-2',
        instruction: 'Añadir 2 g de yuzukosho y mezclar bien con varillas.',
      },
      {
        id: 'st-yuzuteriyaki-3',
        instruction: 'Si queda muy espesa, añadir un poco de agua y volver a mezclar.',
      },
      {
        id: 'st-yuzuteriyaki-4',
        instruction: 'Llenar un biberón limpio, poner fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-gyozas',
    name: 'Salsa Gyozas',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-gyozas-1', name: 'Salsa de soja', amount: '600 ml' },
      { id: 'ing-gyozas-2', name: 'Vinagre de arroz', amount: '75 ml' },
      { id: 'ing-gyozas-3', name: 'Aceite de sésamo', amount: '20 ml' },
    ],
    steps: [
      {
        id: 'st-gyozas-1',
        instruction:
          'Echar directamente en un biberón limpio: 600 ml de salsa de soja, 75 ml de vinagre de arroz y 20 ml de aceite de sésamo.',
      },
      {
        id: 'st-gyozas-2',
        instruction: 'Tapar bien el biberón y agitar para mezclar todo.',
      },
      {
        id: 'st-gyozas-3',
        instruction: 'Poner fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-bulgogi',
    name: 'Bulgogi',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-bulgogi-1', name: 'Gochujang', amount: '1 cucharada' },
      { id: 'ing-bulgogi-2', name: 'Salsa de soja', amount: '3 cucharadas' },
      { id: 'ing-bulgogi-3', name: 'Mirin', amount: '1 cucharada' },
      { id: 'ing-bulgogi-4', name: 'Aceite de sésamo', amount: '1 cucharada' },
      { id: 'ing-bulgogi-5', name: 'Azúcar', amount: '1,5 cucharadas' },
      { id: 'ing-bulgogi-6', name: 'Ajo rallado', amount: '2 dientes' },
      { id: 'ing-bulgogi-7', name: 'Jengibre fresco rallado', amount: '10 g' },
    ],
    steps: [
      {
        id: 'st-bulgogi-1',
        instruction: 'Rallar los 2 dientes de ajo y los 10 g de jengibre fresco.',
      },
      {
        id: 'st-bulgogi-2',
        instruction:
          'Poner todos los ingredientes en un cazo: gochujang, soja, mirin, aceite de sésamo, azúcar, ajo y jengibre.',
      },
      {
        id: 'st-bulgogi-3',
        instruction:
          'Cocinar a fuego medio entre 5 y 7 minutos hasta que espese ligeramente.',
        timerMinutes: 6,
      },
      {
        id: 'st-bulgogi-4',
        instruction: 'Dejar enfriar, envasar con fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-unagi',
    name: 'Salsa unagi',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-unagi-1', name: 'Salsa de soja', amount: '1 taza' },
      { id: 'ing-unagi-2', name: 'Mirin', amount: '1 taza' },
      { id: 'ing-unagi-3', name: 'Azúcar', amount: '1/2 taza' },
      { id: 'ing-unagi-4', name: 'Sake', amount: '4 cucharadas' },
    ],
    steps: [
      {
        id: 'st-unagi-1',
        instruction:
          'Poner en una olla 1 taza de salsa de soja, 1 taza de mirin, media taza de azúcar y 4 cucharadas de sake.',
      },
      {
        id: 'st-unagi-2',
        instruction: 'Hervir durante 15 minutos hasta que reduzca un poco.',
        timerMinutes: 15,
      },
      {
        id: 'st-unagi-3',
        instruction: 'Dejar enfriar, envasar con fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-plancha-okonomiyaki',
    name: 'Okonomiyaki',
    category: 'Plancha y Calientes',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 3,
    activeInShift: true,
    ingredients: [
      { id: 'ing-okono-1', name: 'Huevo', amount: '1 ud' },
      { id: 'ing-okono-2', name: 'Harina', amount: '1/2 cup' },
      { id: 'ing-okono-3', name: 'Ajinomoto', amount: '1/8 tsp' },
      { id: 'ing-okono-4', name: 'Dashi en polvo', amount: '1/2 tsp' },
      { id: 'ing-okono-5', name: 'Levadura', amount: '1/4 tsp' },
      { id: 'ing-okono-6', name: 'Repollo cortado fino', amount: '1 puñado grande' },
      { id: 'ing-okono-7', name: 'Puerro cortado fino', amount: '1/3 puñado' },
      { id: 'ing-okono-8', name: 'Aceite para la plancha', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-okono-1',
        instruction:
          'Cortar fino el repollo (1 puñado grande) y el puerro (1/3 del mismo puñado).',
      },
      {
        id: 'st-okono-2',
        instruction:
          'En un bol mezclar primero el huevo, la levadura, el ajinomoto y el dashi.',
      },
      {
        id: 'st-okono-3',
        instruction: 'Añadir 1/2 cup de harina y mezclar poco.',
      },
      {
        id: 'st-okono-4',
        instruction:
          'Añadir el repollo y el puerro y mezclar SIN apretar la col, ya que desprende agua.',
      },
      {
        id: 'st-okono-5',
        instruction:
          'Poner el aro de medida 190 (un poco más pequeño que el plato de servicio) en la plancha a fuego medio-fuerte, echar aceite dentro y rellenar con mezcla a 1 cm de grosor. Sacar el aro con cuidado y repetir hasta llenar la plancha.',
      },
      {
        id: 'st-okono-6',
        instruction: 'Cocinar unos 4 minutos por la primera cara.',
        timerMinutes: 4,
      },
      {
        id: 'st-okono-7',
        instruction: 'Dar la vuelta y cocinar otros 4 minutos por el otro lado.',
        timerMinutes: 4,
      },
      {
        id: 'st-okono-8',
        instruction:
          'Sacar a un gastro grande, tapar/abatir y pasar a nevera. Dejar unas pocas para el servicio y el resto embolsar, fechar y congelar.',
      },
    ],
  },
  {
    id: 'rec-caliente-sopa-miso',
    name: 'Sopa miso',
    category: 'Plancha y Calientes',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 2,
    activeInShift: true,
    ingredients: [
      { id: 'ing-sopamiso-1', name: 'Agua', amount: '500 ml' },
      { id: 'ing-sopamiso-2', name: 'Dashi en polvo', amount: '1 tsp' },
      { id: 'ing-sopamiso-3', name: 'Pasta de miso', amount: '2 tbsp' },
      { id: 'ing-sopamiso-4', name: 'Alga wakame (para hidratar)', amount: 'c/n' },
      { id: 'ing-sopamiso-5', name: 'Tofu (en dados)', amount: '4 dados / bol' },
      { id: 'ing-sopamiso-6', name: 'Shiitake (tiras salteadas)', amount: '4 láminas / bol' },
      { id: 'ing-sopamiso-7', name: 'Cebolleta cortada fina', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-sopamiso-1',
        instruction:
          'SOPA: Calentar 500 ml de agua (sin hervir) y añadir 1 tsp de dashi en polvo hasta disolver.',
      },
      {
        id: 'st-sopamiso-2',
        instruction:
          'SOPA: Una vez disuelto el dashi, añadir 2 tbsp de miso y mezclar bien. IMPORTANTE: NO PUEDE HERVIR NUNCA.',
      },
      {
        id: 'st-sopamiso-3',
        instruction:
          'PARTIDA: Hidratar wakame, cortar tofu en dados, cortar shiitake en tiras y saltearlos, y cortar cebolleta fina.',
      },
      {
        id: 'st-sopamiso-4',
        instruction:
          'EMPLATADO (por bol): sopa miso + 4 dados de tofu + un pelín de wakame + 4 láminas de shiitake + un pelín de cebolleta cortada fina.',
      },
    ],
  },
  {
    id: 'rec-salsa-mayo-shiracha',
    name: 'Mayo shiracha',
    category: 'Salsas',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-mayoshiracha-1', name: 'Mayonesa', amount: '500 g' },
      { id: 'ing-mayoshiracha-2', name: 'Shiracha', amount: '60 g' },
      { id: 'ing-mayoshiracha-3', name: 'Aceite de sésamo', amount: '20 g' },
      { id: 'ing-mayoshiracha-4', name: 'Mirin', amount: '50 g' },
    ],
    steps: [
      {
        id: 'st-mayoshiracha-1',
        instruction:
          'Poner en un bol 500 g de mayonesa, 60 g de shiracha, 20 g de aceite de sésamo y 50 g de mirin.',
      },
      {
        id: 'st-mayoshiracha-2',
        instruction: 'Mezclar todo bien con varilla hasta que quede homogéneo.',
      },
      {
        id: 'st-mayoshiracha-3',
        instruction: 'Embolsar, poner fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-leche-de-tigre',
    name: 'Leche de Tigre',
    category: 'Salsas',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-lechetigre-1', name: 'Caldo de pescado blanco', amount: '1,5 L' },
      {
        id: 'ing-lechetigre-2',
        name: 'Pescado blanco súper fresco (cuanto más fresco, más caducidad)',
        amount: '110 g',
      },
      { id: 'ing-lechetigre-3', name: 'Cilantro', amount: '20 g' },
      { id: 'ing-lechetigre-4', name: 'Ajinomoto', amount: '15 g' },
      { id: 'ing-lechetigre-5', name: 'Chile rojo sin semillas', amount: '10 g' },
      { id: 'ing-lechetigre-6', name: 'Jengibre (sin pelar)', amount: '25 g' },
      { id: 'ing-lechetigre-7', name: 'Sal (una pizca)', amount: '6 g' },
      { id: 'ing-lechetigre-8', name: 'Apio', amount: '10 g' },
      { id: 'ing-lechetigre-9', name: 'Zumo de lima (solo al servir)', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-lechetigre-1',
        instruction:
          'Usar pescado blanco súper fresco (cuanto más fresco, mayor duración). Quitar las semillas al chile rojo; el jengibre no hace falta pelarlo.',
      },
      {
        id: 'st-lechetigre-2',
        instruction:
          'Triturar todo junto: 1,5 L de caldo de pescado blanco, 110 g de pescado blanco, 20 g de cilantro, 15 g de ajinomoto, 10 g de chile rojo, 25 g de jengibre, 6 g de sal y 10 g de apio.',
      },
      {
        id: 'st-lechetigre-3',
        instruction: 'Colar bien toda la mezcla.',
      },
      {
        id: 'st-lechetigre-4',
        instruction: 'Embolsar, fechar y guardar en el congelador.',
      },
      {
        id: 'st-lechetigre-5',
        instruction:
          'SERVICIO (IMPORTANTE): A la hora de servir, añadir zumo de lima al momento. Tiene que estar ácido, fresco y picante.',
      },
    ],
  },
  {
    id: 'rec-salsa-ceviche',
    name: 'Salsa ceviche',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 3,
    activeInShift: true,
    ingredients: [
      { id: 'ing-salsaceviche-1', name: 'Leche de Tigre', amount: '400 ml' },
      { id: 'ing-salsaceviche-2', name: 'Ají amarillo', amount: '1 cucharadita' },
      { id: 'ing-salsaceviche-3', name: 'Goma xantana', amount: '1/3 cucharadita' },
      { id: 'ing-salsaceviche-4', name: 'Colorante naranja', amount: '1/2 cucharadita' },
    ],
    steps: [
      {
        id: 'st-salsaceviche-1',
        instruction:
          'Poner en vaso de batidora 400 ml de Leche de Tigre, 1 cucharadita de ají amarillo, 1/3 cucharadita de goma xantana y 1/2 cucharadita de colorante naranja.',
      },
      {
        id: 'st-salsaceviche-2',
        instruction: 'Emulsionar todo junto hasta que quede bien ligado y homogéneo.',
      },
      {
        id: 'st-salsaceviche-3',
        instruction: 'Envasar, fechar (caducidad 3 días) y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-mayo-yuzu',
    name: 'Mayo yuzu',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-mayoyuzu-1', name: 'Mayonesa', amount: 'c/n' },
      { id: 'ing-mayoyuzu-2', name: 'Zumo de yuzu', amount: 'c/n' },
      { id: 'ing-mayoyuzu-3', name: 'Azúcar', amount: 'c/n' },
      { id: 'ing-mayoyuzu-4', name: 'Mirin', amount: 'c/n' },
      {
        id: 'ing-mayoyuzu-5',
        name: 'Azúcar glas + goma xantana (opcional, para espesar)',
        amount: 'c/n',
      },
    ],
    steps: [
      {
        id: 'st-mayoyuzu-1',
        instruction: 'Poner en un bol la mayonesa, el zumo de yuzu, el azúcar y el mirin.',
      },
      {
        id: 'st-mayoyuzu-2',
        instruction: 'Mezclar todo bien con varilla hasta integrar.',
      },
      {
        id: 'st-mayoyuzu-3',
        instruction:
          'Opcional: mezclar aparte azúcar glas con goma xantana e incorporarlo para espesar y unificar la mayonesa yuzu.',
      },
      {
        id: 'st-mayoyuzu-4',
        instruction: 'Envasar, fechar y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-uzuzukuri',
    name: 'Salsa uzuzukuri',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-uzuzukuri-1', name: 'Aceite de oliva', amount: '3 partes' },
      { id: 'ing-uzuzukuri-2', name: 'Salsa de soja', amount: '1 parte' },
    ],
    steps: [
      {
        id: 'st-uzuzukuri-1',
        instruction:
          'Echar directamente en un biberón limpio 3 partes de aceite de oliva por 1 parte de salsa de soja.',
      },
      {
        id: 'st-uzuzukuri-2',
        instruction: 'Tapar bien el biberón y mezclar agitando.',
      },
      {
        id: 'st-uzuzukuri-3',
        instruction: 'Fechar y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-mayo-trufa',
    name: 'Mayo trufa',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-mayotrufa-1', name: 'Mayonesa', amount: 'c/n' },
      { id: 'ing-mayotrufa-2', name: 'Tartufata', amount: 'un poco (c/n)' },
    ],
    steps: [
      {
        id: 'st-mayotrufa-1',
        instruction: 'Poner mayonesa en un bol y añadir un poco de tartufata.',
      },
      {
        id: 'st-mayotrufa-2',
        instruction: 'Mezclar bien con varilla hasta que quede homogéneo.',
      },
      {
        id: 'st-mayotrufa-3',
        instruction: 'Pasar a un biberón limpio, fechar y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-nikiri',
    name: 'Nikiri',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-nikiri-1', name: 'Salsa de soja', amount: '3 partes' },
      { id: 'ing-nikiri-2', name: 'Sake', amount: '1 parte' },
      { id: 'ing-nikiri-3', name: 'Mirin', amount: '1 parte' },
    ],
    steps: [
      {
        id: 'st-nikiri-1',
        instruction:
          'Poner en un cazo u olla 3 partes de salsa de soja, 1 parte de sake y 1 parte de mirin.',
      },
      {
        id: 'st-nikiri-2',
        instruction: 'Cocer a fuego lento durante 15 minutos. IMPORTANTE: NO DEBE HERVIR.',
        timerMinutes: 15,
      },
      {
        id: 'st-nikiri-3',
        instruction: 'Dejar enfriar, envasar con fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-base-batata-almibar',
    name: 'Batata en almíbar',
    category: 'Guarniciones y Bases',
    unit: 'Tuppers',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-batata-1', name: 'Batata (pelada y cortada en bastones)', amount: 'c/n' },
      { id: 'ing-batata-2', name: 'Agua', amount: 'c/n' },
      {
        id: 'ing-batata-3',
        name: 'Limas (zumo de 6 uds + echar 3 con piel en la olla)',
        amount: '6 uds',
      },
      { id: 'ing-batata-4', name: 'Azúcar (para el sirope)', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-batata-1',
        instruction: 'Pelar y cortar la batata en bastones.',
      },
      {
        id: 'st-batata-2',
        instruction:
          'Cocer la batata en agua con el zumo de 6 limas y 3 de las limas con piel echadas dentro, unos 40 minutos aproximadamente.',
        timerMinutes: 40,
      },
      {
        id: 'st-batata-3',
        instruction:
          'Comprobar que la batata esté cocida; cuando esté, sacar los bastones y reservar.',
      },
      {
        id: 'st-batata-4',
        instruction:
          'Agregar azúcar al líquido de la olla y cocer hasta obtener un sirope.',
      },
      {
        id: 'st-batata-5',
        instruction:
          'Colocar la batata en un táper e ir bañándola con el almíbar, poniendo papel de horno entre algunas de ellas.',
      },
      {
        id: 'st-batata-6',
        instruction: 'Fechar y guardar en el congelador.',
      },
    ],
  },
  {
    id: 'rec-caliente-mix-setas-relleno',
    name: 'Mix de setas (relleno)',
    category: 'Plancha y Calientes',
    unit: 'Porciones',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-mixsetas-1', name: 'Shiitake', amount: '1 caja' },
      { id: 'ing-mixsetas-2', name: 'Champiñones', amount: '1 caja' },
      { id: 'ing-mixsetas-3', name: 'Shimeji', amount: '4 paquetes' },
      { id: 'ing-mixsetas-4', name: 'Cabeza de ajo (picada)', amount: '1 ud' },
      { id: 'ing-mixsetas-5', name: 'Perejil (picado)', amount: 'c/n' },
      { id: 'ing-mixsetas-6', name: 'Chilis (sin semillas, picados)', amount: '3 uds' },
      { id: 'ing-mixsetas-7', name: 'Salsa de soja', amount: '3 partes' },
      { id: 'ing-mixsetas-8', name: 'Sake', amount: '1 parte' },
      { id: 'ing-mixsetas-9', name: 'Mirin', amount: '1 parte' },
      { id: 'ing-mixsetas-10', name: 'Sal, pimienta y ajinomoto', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-mixsetas-1',
        instruction:
          'Cortar las setas: 1 caja de shiitake, 1 caja de champiñones y 4 paquetes de shimeji.',
      },
      {
        id: 'st-mixsetas-2',
        instruction:
          'Picar 1 cabeza de ajo y el perejil. Quitar las semillas a los 3 chilis y picarlos.',
      },
      {
        id: 'st-mixsetas-3',
        instruction:
          'En un bol metálico pequeño, mezclar 3 partes de salsa de soja, 1 parte de sake y 1 parte de mirin.',
      },
      {
        id: 'st-mixsetas-4',
        instruction:
          'IMPORTANTE: Saltear en el wok por tandas las setas junto con el ajo, el perejil y los chilis picados (NO en olla grande porque se cuecen).',
      },
      {
        id: 'st-mixsetas-5',
        instruction: 'Añadir después los condimentos: sal, pimienta y ajinomoto.',
      },
      {
        id: 'st-mixsetas-6',
        instruction:
          'Añadir después la mezcla de salsas (soja, sake y mirin), integrar todo bien y retirar del fuego.',
      },
      {
        id: 'st-mixsetas-7',
        instruction:
          'Cuando se enfríe, envasar en porciones individuales con film, fechar y guardar en el congelador.',
      },
    ],
  },
  {
    id: 'rec-base-shiitake-marinado',
    name: 'Shiitake marinado (Mix de setas)',
    category: 'Guarniciones y Bases',
    unit: 'Raciones',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-shiitakemar-1', name: 'Shiitake (laminados)', amount: 'c/n' },
      { id: 'ing-shiitakemar-2', name: 'Soja sin gluten', amount: 'c/n' },
      { id: 'ing-shiitakemar-3', name: 'Sushi-zu', amount: '1 pizca' },
    ],
    steps: [
      {
        id: 'st-shiitakemar-1',
        instruction: 'Laminar los shiitake.',
      },
      {
        id: 'st-shiitakemar-2',
        instruction:
          'Marinar los shiitake laminados en soja sin gluten con una pizca de sushi-zu.',
      },
      {
        id: 'st-shiitakemar-3',
        instruction:
          'Empaquetar en raciones individuales, fechar y guardar en el congelador.',
      },
    ],
  },
  {
    id: 'rec-salsa-yakiniku',
    name: 'Salsa yakiniku',
    category: 'Salsas',
    unit: 'Biberones',
    dailyTarget: 1,
    shelfLifeDays: 7,
    activeInShift: true,
    ingredients: [
      { id: 'ing-yakiniku-1', name: 'Salsa de soja', amount: '4 cucharadas' },
      { id: 'ing-yakiniku-2', name: 'Mirin', amount: '2 cucharadas' },
      { id: 'ing-yakiniku-3', name: 'Sake', amount: '2 cucharadas' },
      { id: 'ing-yakiniku-4', name: 'Aceite de sésamo', amount: '1 cucharada' },
      { id: 'ing-yakiniku-5', name: 'Miel', amount: '1 cucharada' },
      { id: 'ing-yakiniku-6', name: 'Azúcar', amount: '2 cucharadas' },
      { id: 'ing-yakiniku-7', name: 'Ajo rallado', amount: '1 diente' },
      { id: 'ing-yakiniku-8', name: 'Jengibre rallado', amount: '1 trocito (3 cm)' },
    ],
    steps: [
      {
        id: 'st-yakiniku-1',
        instruction: 'Rallar 1 diente de ajo y 1 trocito de 3 cm de jengibre.',
      },
      {
        id: 'st-yakiniku-2',
        instruction:
          'Poner en un cazo los líquidos junto con la miel (soja, mirin, sake, aceite de sésamo y miel) y calentar a fuego fuerte durante 1 minuto.',
        timerMinutes: 1,
      },
      {
        id: 'st-yakiniku-3',
        instruction:
          'Añadir el resto de ingredientes (2 cucharadas de azúcar, ajo y jengibre rallado) y cocer a fuego alto durante 2 minutos.',
        timerMinutes: 2,
      },
      {
        id: 'st-yakiniku-4',
        instruction: 'Retirar del fuego y dejar enfriar.',
      },
      {
        id: 'st-yakiniku-5',
        instruction:
          'Una vez fría, rellenar un biberón, fechar y guardar en la nevera (o embolsar, fechar y congelar).',
      },
    ],
  },
  {
    id: 'rec-base-sushi-zu',
    name: 'Sushi-zu',
    category: 'Guarniciones y Bases',
    unit: 'Botellas',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-sushizu-1', name: 'Azúcar', amount: '600 g (x6: 3,6 kg)' },
      { id: 'ing-sushizu-2', name: 'Sal', amount: '100 g (x6: 600 g)' },
      { id: 'ing-sushizu-3', name: 'Mirin', amount: '80 ml (x6: 480 ml)' },
      { id: 'ing-sushizu-4', name: 'Vinagre', amount: '1 L (x6: 6 L)' },
      { id: 'ing-sushizu-5', name: 'Alga kombu', amount: '1 trozo' },
    ],
    steps: [
      {
        id: 'st-sushizu-1',
        instruction:
          'Poner en una olla 600 g de azúcar, 100 g de sal, 80 ml de mirin, 1 L de vinagre y un trozo de alga kombu. NOTA: esta receta se suele hacer x6 (3,6 kg azúcar, 600 g sal, 480 ml mirin y 6 L vinagre).',
      },
      {
        id: 'st-sushizu-2',
        instruction:
          'Calentar hasta disolver por completo el azúcar y la sal. IMPORTANTE: NO DEBE HERVIR.',
      },
      {
        id: 'st-sushizu-3',
        instruction: 'Una vez disuelto, retirar del fuego y dejar enfriar.',
      },
      {
        id: 'st-sushizu-4',
        instruction: 'Cuando se enfríe, rellenar su botella correspondiente y fechar.',
      },
    ],
  },
  {
    id: 'rec-caliente-karaage',
    name: 'Karaage',
    category: 'Plancha y Calientes',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      {
        id: 'ing-karaage-1',
        name: 'Contramuslos de pollo (en dados, sin huesos ni cartílagos)',
        amount: '3 kg',
      },
      { id: 'ing-karaage-2', name: 'Sal', amount: '1/2 cucharadita' },
      { id: 'ing-karaage-3', name: 'Pimienta', amount: '1/2 cucharadita' },
      { id: 'ing-karaage-4', name: 'Ajo en polvo', amount: '25 g' },
      { id: 'ing-karaage-5', name: 'Jengibre en polvo', amount: '50 g' },
      { id: 'ing-karaage-6', name: 'Salsa de soja sin gluten', amount: '100 g' },
      { id: 'ing-karaage-7', name: 'Huevo', amount: '1 ud' },
      { id: 'ing-karaage-8', name: 'Maicena', amount: '150 g' },
      { id: 'ing-karaage-9', name: 'Katakuriko (fécula de patata)', amount: '150 g' },
    ],
    steps: [
      {
        id: 'st-karaage-1',
        instruction:
          'Cortar los 3 kg de contramuslos de pollo en dados, revisando con cuidado que no queden huesos ni cartílagos.',
      },
      {
        id: 'st-karaage-2',
        instruction:
          'Añadir 1/2 cucharadita de sal, 1/2 cucharadita de pimienta, 25 g de ajo en polvo y 50 g de jengibre en polvo. Mezclar muy bien los secos.',
      },
      {
        id: 'st-karaage-3',
        instruction: 'Añadir 100 g de salsa de soja sin gluten y volver a mezclar.',
      },
      {
        id: 'st-karaage-4',
        instruction:
          'Tapar y dejar en nevera mínimo 2 horas (lo ideal es dejarlo hasta el día siguiente).',
        timerMinutes: 120,
      },
      {
        id: 'st-karaage-5',
        instruction:
          'Añadir 1 huevo al pollo y mezclar. Aparte, mezclar 150 g de maicena con 150 g de katakuriko (fécula de patata).',
      },
      {
        id: 'st-karaage-6',
        instruction:
          'Hacer bolas de unos 40 g con el pollo y rebozar un poco en el mix de harinas.',
      },
      {
        id: 'st-karaage-7',
        instruction:
          'Freír durante 3 minutos y colocar sobre una rejilla para que escurra el aceite.',
        timerMinutes: 3,
      },
      {
        id: 'st-karaage-8',
        instruction:
          'Pasar a un gastro y llevar al abatidor. A las 6 horas estará listo: apartar parte para la partida y el resto envasar (IMPORTANTE: NO hacer vacío), fechar y congelar.',
      },
      {
        id: 'st-karaage-9',
        instruction:
          'SERVICIO: Durante el servicio, desde frío de nevera, freír 3 minutos.',
        timerMinutes: 3,
      },
    ],
  },
  {
    id: 'rec-caliente-chasu',
    name: 'Chasū',
    category: 'Plancha y Calientes',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      {
        id: 'ing-chasu-carne-1',
        name: 'Panceta de cerdo (sin piel ni huesos, tiras de ~4 dedos de grosor)',
        amount: '1 ud',
      },
      { id: 'ing-chasu-carne-2', name: 'Salsa Chasū', amount: 'un poco (c/n)' },
      { id: 'ing-chasu-carne-3', name: 'Agua (para diluir salsa en servicio)', amount: 'un poco (c/n)' },
    ],
    steps: [
      {
        id: 'st-chasu-carne-1',
        instruction:
          'Cortar la panceta de cerdo en tiras de unos 4 dedos de grosor y retirar la piel y los huesos.',
      },
      {
        id: 'st-chasu-carne-2',
        instruction: 'Sellar la panceta en una sartén vieja.',
      },
      {
        id: 'st-chasu-carne-3',
        instruction: 'Envasar al vacío con un poco de salsa Chasū.',
      },
      {
        id: 'st-chasu-carne-4',
        instruction:
          'Preparar el roner en olla grande con agua casi hasta arriba y las bolsas dentro. Tapar la olla con film tocando un poco el agua (sin obstruir la máquina) para evitar que se evapore y corte la cocción prematuramente.',
      },
      {
        id: 'st-chasu-carne-5',
        instruction:
          'Cocer a baja temperatura: 68 °C durante 12 h (durante la madrugada) o 75 °C durante 8 h (a primera hora).',
      },
      {
        id: 'st-chasu-carne-6',
        instruction:
          'Una vez transcurrido el tiempo, enfriar las bolsas con hielo o en el abatidor.',
      },
      {
        id: 'st-chasu-carne-7',
        instruction:
          'Una vez frío, desembolsar y cortar en lonchas súper finas. Volver a embolsar, sellar al vacío, fechar y guardar en el congelador.',
      },
      {
        id: 'st-chasu-carne-8',
        instruction:
          'SERVICIO: Pasar la parte de servicio a una olla pequeña con un poco de salsa Chasū diluida en un poco de agua y mantener a 60 °C durante todo el servicio.',
      },
    ],
  },
  {
    id: 'rec-caliente-takokorokke',
    name: 'Takokorokke',
    category: 'Plancha y Calientes',
    unit: 'Bolsas',
    dailyTarget: 1,
    shelfLifeDays: 30,
    activeInShift: true,
    ingredients: [
      { id: 'ing-takokorokke-1', name: 'Harina (para la velouté)', amount: '500 g' },
      { id: 'ing-takokorokke-2', name: 'Mantequilla', amount: '200 g' },
      { id: 'ing-takokorokke-3', name: 'Dashi', amount: '100 g' },
      { id: 'ing-takokorokke-4', name: 'Salsa de soja', amount: '100 ml' },
      { id: 'ing-takokorokke-5', name: 'Mirin', amount: '100 ml' },
      { id: 'ing-takokorokke-6', name: 'Pulpo (picado en trozos que se noten)', amount: '1 kg' },
      { id: 'ing-takokorokke-7', name: 'Puerro (picado súper fino)', amount: '125 g' },
      { id: 'ing-takokorokke-8', name: 'Benishoga (picado súper fino)', amount: '100 g' },
      { id: 'ing-takokorokke-9', name: 'Cebolleta holandesa (picada súper fina)', amount: '125 g' },
      { id: 'ing-takokorokke-10', name: 'Agua', amount: '2,5 L' },
      { id: 'ing-takokorokke-11', name: 'Caldo de pulpo', amount: '2,5 L' },
      { id: 'ing-takokorokke-12', name: 'Harina, huevo y panko (para rebozar)', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-takokorokke-1',
        instruction:
          'Picar todo súper pequeñito (puerro, benishoga y cebolleta holandesa), EXCEPTO el pulpo: cortarlo en trozos que se noten al comer.',
      },
      {
        id: 'st-takokorokke-2',
        instruction:
          'Poner a calentar 2,5 L de agua con 2,5 L de caldo de pulpo, 100 g de dashi, 100 ml de soja y 100 ml de mirin.',
      },
      {
        id: 'st-takokorokke-3',
        instruction:
          'En una olla grande, saltear las verduras (puerro, benishoga y cebolleta) en los 200 g de mantequilla.',
      },
      {
        id: 'st-takokorokke-4',
        instruction:
          'Agregar el pulpo picado; si suelta líquido que no sea mantequilla, esperar a que se evapore por completo.',
      },
      {
        id: 'st-takokorokke-5',
        instruction:
          'Añadir los 500 g de harina y NO dejar de remover con la varilla para evitar que se pegue o se queme, hasta que la harina esté ligeramente tostada.',
      },
      {
        id: 'st-takokorokke-6',
        instruction:
          'Añadir el caldo caliente poco a poco y sin dejar de remover con varilla (es una velouté) hasta obtener una masa cremosa.',
      },
      {
        id: 'st-takokorokke-7',
        instruction:
          'Retirar del fuego, volcar a un gastro, tapar a piel con film y guardar en la nevera hasta el día siguiente.',
      },
      {
        id: 'st-takokorokke-8',
        instruction:
          'Al día siguiente, formar bolitas de entre 20 y 25 g, pasarlas por harina, huevo y panko, colocarlas con cuidado en gastro o táper y llevar al abatidor.',
      },
      {
        id: 'st-takokorokke-9',
        instruction:
          'Pasadas 6 horas en el abatidor estarán congeladas: embolsar, fechar y guardar en el congelador.',
      },
    ],
  },
  {
    id: 'rec-base-pasteurizar-huevos',
    name: 'Pasteurizar huevos',
    category: 'Guarniciones y Bases',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 5,
    activeInShift: true,
    ingredients: [
      { id: 'ing-pasthuevos-1', name: 'Huevos', amount: 'c/n' },
      { id: 'ing-pasthuevos-2', name: 'Agua (para el roner)', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-pasthuevos-1',
        instruction: 'Preparar el roner con agua y estabilizar a 60 °C.',
      },
      {
        id: 'st-pasthuevos-2',
        instruction:
          'Introducir los huevos con cuidado en el agua a 60 °C y pasteurizar durante 10 minutos.',
        timerMinutes: 10,
      },
      {
        id: 'st-pasthuevos-3',
        instruction:
          'Sacar, enfriar rápido, colocar en recipiente limpio con fecha y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-salsa-umeboshi',
    name: 'Umeboshi',
    category: 'Salsas',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 15,
    activeInShift: true,
    ingredients: [
      { id: 'ing-umeboshi-1', name: 'Umeboshi (deshuesada)', amount: 'c/n' },
      { id: 'ing-umeboshi-2', name: 'Mirin', amount: 'c/n' },
      { id: 'ing-umeboshi-3', name: 'Azúcar', amount: 'c/n' },
      { id: 'ing-umeboshi-4', name: 'Colorante rojo', amount: 'c/n' },
    ],
    steps: [
      {
        id: 'st-umeboshi-1',
        instruction:
          'Deshuesar previamente la umeboshi con cuidado para que no quede ningún hueso antes de triturar.',
      },
      {
        id: 'st-umeboshi-2',
        instruction: 'Triturar la umeboshi deshuesada hasta obtener una pasta fina.',
      },
      {
        id: 'st-umeboshi-3',
        instruction:
          'Añadir mirin, azúcar y colorante rojo, y volver a triturar hasta que quede todo bien integrado.',
      },
      {
        id: 'st-umeboshi-4',
        instruction: 'Envasar en recipiente limpio, fechar y guardar en la nevera.',
      },
    ],
  },
  {
    id: 'rec-base-tejas',
    name: 'Tejas',
    category: 'Guarniciones y Bases',
    unit: 'Lotes',
    dailyTarget: 1,
    shelfLifeDays: 5,
    activeInShift: true,
    ingredients: [
      { id: 'ing-tejas-1', name: 'Clara de huevo', amount: '1 ud' },
      { id: 'ing-tejas-2', name: 'Harina', amount: '25 g' },
      { id: 'ing-tejas-3', name: 'Aceite de oliva + aceite de sésamo', amount: '25 g' },
      { id: 'ing-tejas-4', name: 'Sésamo', amount: '2 cucharadas' },
      { id: 'ing-tejas-5', name: 'Sal', amount: '1/4 cucharadita' },
      { id: 'ing-tejas-6', name: 'Wasabi', amount: '1 cucharadita' },
    ],
    steps: [
      {
        id: 'st-tejas-1',
        instruction:
          'Mezclar todo en un bol: 1 clara de huevo, 25 g de harina, 25 g de aceite de oliva + aceite de sésamo, 2 cucharadas de sésamo, 1/4 cucharadita de sal y 1 cucharadita de wasabi.',
      },
      {
        id: 'st-tejas-2',
        instruction: 'Extender la masa fina en los moldes.',
      },
      {
        id: 'st-tejas-3',
        instruction: 'Hornear a 170 °C de 6 a 10 minutos (vigilar a partir del minuto 6).',
        timerMinutes: 8,
      },
      {
        id: 'st-tejas-4',
        instruction: 'Dejar enfriar y guardar en recipiente hermético bien cerrado con fecha.',
      },
    ],
  },
];

export function createSeedKitchenState(): KitchenState {
  const now = new Date();
  const production: Record<string, ProductionEntry> = {};

  for (const recipe of CATALOG_RECIPES) {
    production[recipe.id] = {
      recipeId: recipe.id,
      done: 0,
      target: recipe.dailyTarget,
      updatedAt: now.toISOString(),
    };
  }

  return {
    recipes: CATALOG_RECIPES,
    production,
    lots: [],
    stock: [],
    settings: {
      kitchenName: 'Cocina Central',
      managerPin: '1234',
      lastShiftResetAt: now.toISOString(),
      viewMode: 'guided',
    },
  };
}
