// The forge's wordbook: every compound the game knows, each with its two roots,
// its family (the word family a set bonus is built from) and a one-line meaning.
// All words are plain English compounds; nothing here is copied from another game.
export const COMPOUNDS = [
  // SUN family — the forge's first lesson: one root, many fusions.
  { a: 'SUN', b: 'LIGHT', word: 'SUNLIGHT', family: 'SUN', def: 'Light that comes from the sun.' },
  { a: 'SUN', b: 'SET', word: 'SUNSET', family: 'SUN', def: 'The sun going down at the end of the day.' },
  { a: 'SUN', b: 'RISE', word: 'SUNRISE', family: 'SUN', def: 'The sun coming up at the start of the day.' },
  { a: 'SUN', b: 'FLOWER', word: 'SUNFLOWER', family: 'SUN', def: 'A tall flower that turns to face the sun.' },
  { a: 'SUN', b: 'SHINE', word: 'SUNSHINE', family: 'SUN', def: 'Bright light and warmth from the sun.' },
  { a: 'SUN', b: 'BEAM', word: 'SUNBEAM', family: 'SUN', def: 'A single ray of sunlight.' },
  { a: 'SUN', b: 'DAY', word: 'SUNDAY', family: 'SUN', def: 'The first day of the week.' },
  { a: 'SUN', b: 'ROOM', word: 'SUNROOM', family: 'SUN', def: 'A bright room full of windows.' },
  // MOON family
  { a: 'MOON', b: 'LIGHT', word: 'MOONLIGHT', family: 'MOON', def: 'The pale light of the moon at night.' },
  { a: 'MOON', b: 'BEAM', word: 'MOONBEAM', family: 'MOON', def: 'A ray of moonlight.' },
  { a: 'MOON', b: 'STONE', word: 'MOONSTONE', family: 'MOON', def: 'A milky gem that glows like the moon.' },
  { a: 'MOON', b: 'SHINE', word: 'MOONSHINE', family: 'MOON', def: 'Strong home-made liquor; also, moonlight.' },
  { a: 'MOON', b: 'DAY', word: 'MONDAY', family: 'MOON', def: 'The second day of the week.' },
  // STAR family
  { a: 'STAR', b: 'FISH', word: 'STARFISH', family: 'STAR', def: 'A sea animal shaped like a star.' },
  { a: 'STAR', b: 'LIGHT', word: 'STARLIGHT', family: 'STAR', def: 'The faint light of distant stars.' },
  { a: 'STAR', b: 'DUST', word: 'STARDUST', family: 'STAR', def: 'Tiny sparkling dust, like ground-up stars.' },
  { a: 'STAR', b: 'BOARD', word: 'STARBOARD', family: 'STAR', def: 'The right side of a ship, facing forward.' },
  // SEA family
  { a: 'SEA', b: 'SHORE', word: 'SEASHORE', family: 'SEA', def: 'The land along the edge of the sea.' },
  { a: 'SEA', b: 'SHELL', word: 'SEASHELL', family: 'SEA', def: 'The hard shell of a sea creature.' },
  { a: 'SEA', b: 'STAR', word: 'SEASTAR', family: 'SEA', def: 'Another name for a starfish.' },
  { a: 'SEA', b: 'WATER', word: 'SEAWATER', family: 'SEA', def: 'The salty water of the sea.' },
  { a: 'SEA', b: 'SIDE', word: 'SEASIDE', family: 'SEA', def: 'A place beside the sea.' },
  // FIRE family
  { a: 'FIRE', b: 'FLY', word: 'FIREFLY', family: 'FIRE', def: 'A beetle that glows in the dark.' },
  { a: 'FIRE', b: 'WORK', word: 'FIREWORK', family: 'FIRE', def: 'A rocket that bursts into coloured sparks.' },
  { a: 'FIRE', b: 'HOUSE', word: 'FIREHOUSE', family: 'FIRE', def: 'The station where firefighters wait.' },
  { a: 'FIRE', b: 'PLACE', word: 'FIREPLACE', family: 'FIRE', def: 'The hearth where a fire burns indoors.' },
  { a: 'FIRE', b: 'WOOD', word: 'FIREWOOD', family: 'FIRE', def: 'Wood cut and dried for burning.' },
  // SNOW family
  { a: 'SNOW', b: 'BALL', word: 'SNOWBALL', family: 'SNOW', def: 'Snow pressed into a ball for throwing.' },
  { a: 'SNOW', b: 'MAN', word: 'SNOWMAN', family: 'SNOW', def: 'A figure built from balls of snow.' },
  { a: 'SNOW', b: 'FLAKE', word: 'SNOWFLAKE', family: 'SNOW', def: 'A single crystal of snow.' },
  { a: 'SNOW', b: 'STORM', word: 'SNOWSTORM', family: 'SNOW', def: 'A storm that brings heavy snow.' },
  // RAIN family
  { a: 'RAIN', b: 'BOW', word: 'RAINBOW', family: 'RAIN', def: 'An arc of colour after rain.' },
  { a: 'RAIN', b: 'DROP', word: 'RAINDROP', family: 'RAIN', def: 'A single drop of rain.' },
  { a: 'RAIN', b: 'FALL', word: 'RAINFALL', family: 'RAIN', def: 'The amount of rain that falls.' },
  { a: 'RAIN', b: 'COAT', word: 'RAINCOAT', family: 'RAIN', def: 'A waterproof coat for rainy days.' },
  // WATER family
  { a: 'WATER', b: 'FALL', word: 'WATERFALL', family: 'WATER', def: 'Water falling from a high rock.' },
  { a: 'WATER', b: 'MELON', word: 'WATERMELON', family: 'WATER', def: 'A huge, juicy, watery fruit.' },
  { a: 'WATER', b: 'PROOF', word: 'WATERPROOF', family: 'WATER', def: 'Sealed so water cannot get in.' },
  { a: 'WATER', b: 'WAY', word: 'WATERWAY', family: 'WATER', def: 'A river or canal boats can travel on.' },
  // BOOK family
  { a: 'BOOK', b: 'WORM', word: 'BOOKWORM', family: 'BOOK', def: 'Someone who loves reading.' },
  { a: 'BOOK', b: 'MARK', word: 'BOOKMARK', family: 'BOOK', def: 'A slip that keeps your place in a book.' },
  { a: 'BOOK', b: 'SHOP', word: 'BOOKSHOP', family: 'BOOK', def: 'A shop that sells books.' },
  { a: 'BOOK', b: 'CASE', word: 'BOOKCASE', family: 'BOOK', def: 'A shelf for keeping books.' },
  // KEY family
  { a: 'KEY', b: 'BOARD', word: 'KEYBOARD', family: 'KEY', def: 'The board of keys you type on.' },
  { a: 'KEY', b: 'HOLE', word: 'KEYHOLE', family: 'KEY', def: 'The hole a key goes into.' },
  { a: 'KEY', b: 'CHAIN', word: 'KEYCHAIN', family: 'KEY', def: 'A ring that keeps your keys together.' },
  // LIGHT family
  { a: 'LIGHT', b: 'HOUSE', word: 'LIGHTHOUSE', family: 'LIGHT', def: 'A tower whose light guides ships.' },
  { a: 'LIGHT', b: 'WEIGHT', word: 'LIGHTWEIGHT', family: 'LIGHT', def: 'Very light; easy to carry.' },
  { a: 'DAY', b: 'LIGHT', word: 'DAYLIGHT', family: 'LIGHT', def: 'The light of day.' },
  // BUTTER family
  { a: 'BUTTER', b: 'FLY', word: 'BUTTERFLY', family: 'BUTTER', def: 'An insect with big coloured wings.' },
  { a: 'BUTTER', b: 'CUP', word: 'BUTTERCUP', family: 'BUTTER', def: 'A small yellow wildflower.' },
  // FOOT family
  { a: 'FOOT', b: 'BALL', word: 'FOOTBALL', family: 'FOOT', def: 'The game played by kicking a ball.' },
  { a: 'FOOT', b: 'PRINT', word: 'FOOTPRINT', family: 'FOOT', def: 'The mark a foot leaves behind.' },
  { a: 'FOOT', b: 'STEP', word: 'FOOTSTEP', family: 'FOOT', def: 'The sound of one step.' },
  // HAND family
  { a: 'HAND', b: 'SHAKE', word: 'HANDSHAKE', family: 'HAND', def: 'Shaking hands to greet or agree.' },
  { a: 'HAND', b: 'BAG', word: 'HANDBAG', family: 'HAND', def: 'A small bag carried in the hand.' },
  { a: 'HAND', b: 'MADE', word: 'HANDMADE', family: 'HAND', def: 'Made by hand, not by machine.' },
  // WORK family
  { a: 'WORK', b: 'SHOP', word: 'WORKSHOP', family: 'WORK', def: 'A room where things are made or fixed.' },
  { a: 'WORK', b: 'PLACE', word: 'WORKPLACE', family: 'WORK', def: 'The place where you work.' },
  { a: 'WORK', b: 'HORSE', word: 'WORKHORSE', family: 'WORK', def: 'A horse — or person — that works hard.' },
  // HOME family
  { a: 'HOME', b: 'WORK', word: 'HOMEWORK', family: 'HOME', def: 'School work done at home.' },
  { a: 'HOME', b: 'MADE', word: 'HOMEMADE', family: 'HOME', def: 'Made at home, not bought.' },
  { a: 'HOME', b: 'TOWN', word: 'HOMETOWN', family: 'HOME', def: 'The town where you grew up.' },
  // DAY / NIGHT family
  { a: 'DAY', b: 'DREAM', word: 'DAYDREAM', family: 'DAY', def: 'A pleasant dream while you are awake.' },
  { a: 'NIGHT', b: 'FALL', word: 'NIGHTFALL', family: 'DAY', def: 'The time when night begins.' },
  { a: 'NIGHT', b: 'MARE', word: 'NIGHTMARE', family: 'DAY', def: 'A frightening dream.' },
  // THUNDER family
  { a: 'THUNDER', b: 'STORM', word: 'THUNDERSTORM', family: 'THUNDER', def: 'A storm with thunder and lightning.' },
  { a: 'THUNDER', b: 'BOLT', word: 'THUNDERBOLT', family: 'THUNDER', def: 'A sudden flash of lightning.' },
  // HONEY family
  { a: 'HONEY', b: 'MOON', word: 'HONEYMOON', family: 'HONEY', def: 'A holiday taken by newlyweds.' },
  { a: 'HONEY', b: 'COMB', word: 'HONEYCOMB', family: 'HONEY', def: 'The wax cells where bees store honey.' },
  // BLACK family
  { a: 'BLACK', b: 'BERRY', word: 'BLACKBERRY', family: 'BLACK', def: 'A dark, sweet, juicy berry.' },
  { a: 'BLACK', b: 'BIRD', word: 'BLACKBIRD', family: 'BLACK', def: 'A bird with black feathers.' },
  { a: 'BLACK', b: 'SMITH', word: 'BLACKSMITH', family: 'BLACK', def: 'A smith who forges iron.' },
  // Single-word wonders from other families
  { a: 'GRASS', b: 'HOPPER', word: 'GRASSHOPPER', family: 'GRASS', def: 'An insect that hops through grass.' },
  { a: 'SAND', b: 'BOX', word: 'SANDBOX', family: 'SAND', def: 'A box of sand for children to play in.' },
  { a: 'SAND', b: 'STONE', word: 'SANDSTONE', family: 'SAND', def: 'A soft rock made of sand grains.' },
  { a: 'COW', b: 'BOY', word: 'COWBOY', family: 'COW', def: 'A rider who herds cattle.' },
  { a: 'PAN', b: 'CAKE', word: 'PANCAKE', family: 'PAN', def: 'A flat cake fried in a pan.' },
  { a: 'CUP', b: 'CAKE', word: 'CUPCAKE', family: 'PAN', def: 'A tiny cake baked in a cup.' },
  { a: 'TEA', b: 'POT', word: 'TEAPOT', family: 'TEA', def: 'A pot for brewing tea.' },
  { a: 'TEA', b: 'CUP', word: 'TEACUP', family: 'TEA', def: 'A small cup for drinking tea.' },
  { a: 'POP', b: 'CORN', word: 'POPCORN', family: 'POP', def: 'Corn that pops into fluffy puffs.' },
  { a: 'AIR', b: 'PLANE', word: 'AIRPLANE', family: 'AIR', def: 'A machine that flies through the air.' },
  { a: 'AIR', b: 'PORT', word: 'AIRPORT', family: 'AIR', def: 'Where airplanes take off and land.' },
  { a: 'DOWN', b: 'LOAD', word: 'DOWNLOAD', family: 'DOWN', def: 'To copy a file down from the internet.' },
  { a: 'DOWN', b: 'FALL', word: 'DOWNFALL', family: 'DOWN', def: 'A sudden fall from power.' },
  { a: 'OVER', b: 'COAT', word: 'OVERCOAT', family: 'OVER', def: 'A long warm coat worn over clothes.' },
  { a: 'OVER', b: 'FLOW', word: 'OVERFLOW', family: 'OVER', def: 'To spill over the edge.' },
  { a: 'UNDER', b: 'GROUND', word: 'UNDERGROUND', family: 'UNDER', def: 'Beneath the surface of the ground.' },
  { a: 'BACK', b: 'PACK', word: 'BACKPACK', family: 'BACK', def: 'A bag carried on the back.' },
  { a: 'BACK', b: 'YARD', word: 'BACKYARD', family: 'BACK', def: 'The yard behind a house.' },
  { a: 'BACK', b: 'BONE', word: 'BACKBONE', family: 'BACK', def: 'The spine; also, courage.' },
  { a: 'BASKET', b: 'BALL', word: 'BASKETBALL', family: 'BASKET', def: 'A game of shooting a ball into a basket.' },
  { a: 'BASE', b: 'BALL', word: 'BASEBALL', family: 'BASE', def: 'A game of bat, ball and bases.' },
  { a: 'SOFT', b: 'WARE', word: 'SOFTWARE', family: 'SOFT', def: 'The programs that run a computer.' },
  { a: 'HARD', b: 'WARE', word: 'HARDWARE', family: 'HARD', def: 'The physical parts of a computer.' },
  { a: 'PASS', b: 'WORD', word: 'PASSWORD', family: 'PASS', def: 'A secret word that lets you in.' },
  { a: 'PASS', b: 'PORT', word: 'PASSPORT', family: 'PASS', def: 'The book that lets you cross borders.' },
  { a: 'PLAY', b: 'GROUND', word: 'PLAYGROUND', family: 'PLAY', def: 'A place built for children to play.' },
  { a: 'EARTH', b: 'QUAKE', word: 'EARTHQUAKE', family: 'EARTH', def: 'The ground shaking violently.' },
  { a: 'SKY', b: 'SCRAPER', word: 'SKYSCRAPER', family: 'SKY', def: 'A tower so tall it seems to scrape the sky.' },
  { a: 'TOOTH', b: 'BRUSH', word: 'TOOTHBRUSH', family: 'TOOTH', def: 'A brush for cleaning teeth.' },
  { a: 'TOOTH', b: 'PASTE', word: 'TOOTHPASTE', family: 'TOOTH', def: 'The paste you brush your teeth with.' },
  { a: 'WIND', b: 'MILL', word: 'WINDMILL', family: 'WIND', def: 'A mill turned by the wind.' },
  { a: 'DRAGON', b: 'FLY', word: 'DRAGONFLY', family: 'DRAGON', def: 'A long-winged insect that darts over water.' },
  { a: 'LADY', b: 'BUG', word: 'LADYBUG', family: 'LADY', def: 'A tiny red beetle with black spots.' },
  { a: 'JELLY', b: 'FISH', word: 'JELLYFISH', family: 'JELLY', def: 'A soft sea creature that stings.' },
  { a: 'CLOCK', b: 'WORK', word: 'CLOCKWORK', family: 'CLOCK', def: 'Machinery that ticks like a clock.' },
  { a: 'BULL', b: 'FROG', word: 'BULLFROG', family: 'BULL', def: 'A big frog with a deep croak.' },
  { a: 'CAT', b: 'FISH', word: 'CATFISH', family: 'CAT', def: 'A whiskered fish that lives on riverbeds.' },
  { a: 'DOG', b: 'HOUSE', word: 'DOGHOUSE', family: 'DOG', def: 'A small house for a dog.' },
  { a: 'BIRD', b: 'HOUSE', word: 'BIRDHOUSE', family: 'BIRD', def: 'A small house for a bird.' },
  { a: 'TREE', b: 'HOUSE', word: 'TREEHOUSE', family: 'TREE', def: 'A little house built in a tree.' },
  { a: 'TREE', b: 'TOP', word: 'TREETOP', family: 'TREE', def: 'The very top of a tree.' },
  { a: 'DOOR', b: 'BELL', word: 'DOORBELL', family: 'DOOR', def: 'A bell that rings when someone is at the door.' },
  { a: 'DOOR', b: 'KNOB', word: 'DOORKNOB', family: 'DOOR', def: 'The knob you turn to open a door.' },
  { a: 'BED', b: 'ROOM', word: 'BEDROOM', family: 'BED', def: 'The room where you sleep.' },
  { a: 'BATH', b: 'ROOM', word: 'BATHROOM', family: 'BED', def: 'The room with the bath.' },
  { a: 'GREEN', b: 'HOUSE', word: 'GREENHOUSE', family: 'GREEN', def: 'A glass house where plants grow.' },
  { a: 'SHORE', b: 'LINE', word: 'SHORELINE', family: 'SEA', def: 'The line where land meets water.' },
  { a: 'EGG', b: 'SHELL', word: 'EGGSHELL', family: 'EGG', def: 'The thin shell of an egg.' },
  { a: 'EGG', b: 'PLANT', word: 'EGGPLANT', family: 'EGG', def: 'A purple vegetable shaped like an egg.' },
  { a: 'BOARD', b: 'WALK', word: 'BOARDWALK', family: 'BOARD', def: 'A wooden walkway, often by the sea.' },
  { a: 'BLACK', b: 'BOARD', word: 'BLACKBOARD', family: 'BOARD', def: 'A dark board teachers write on.' },
  { a: 'EVERY', b: 'THING', word: 'EVERYTHING', family: 'EVERY', def: 'All things; the whole lot.' },
  { a: 'SOME', b: 'THING', word: 'SOMETHING', family: 'EVERY', def: 'A thing, not named.' },
  { a: 'NO', b: 'THING', word: 'NOTHING', family: 'EVERY', def: 'Not a single thing.' },
  // The forge's proudest chain: a word forged twice.
  { a: 'SUNFLOWER', b: 'SEED', word: 'SUNFLOWERSEED', family: 'SUN', def: 'The seed of a sunflower — a word forged twice.' },
];

/** Look a pair up either way round: SUN+LIGHT and LIGHT+SUN forge the same word. */
export function findCompound(first, second) {
  for (const entry of COMPOUNDS) {
    if ((entry.a === first && entry.b === second) || (entry.a === second && entry.b === first)) return entry;
  }
  return null;
}

/** Every compound a root can still forge with a root on the rack. */
export function partnersOf(root, rack) {
  const found = [];
  for (const other of rack) {
    if (other === root) continue;
    const hit = findCompound(root, other);
    if (hit && !found.some((entry) => entry.word === hit.word)) found.push(hit);
  }
  return found;
}

/** The families, in the order the set tracker shows them. */
export const FAMILIES = [...new Set(COMPOUNDS.map((entry) => entry.family))];

/** All compounds of one family, for set completion. */
export function familyWords(family) {
  return COMPOUNDS.filter((entry) => entry.family === family);
}
