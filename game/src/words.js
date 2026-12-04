// The word list for Word Alchemy: real English compound words, each split into
// its two parts, with a Chinese meaning. A round fuses exactly two of the six
// shown parts into one of these words. Parts may repeat across entries (SUN in
// SUNFLOWER and SUNSHINE); the round builder in alchemy.js checks every pair of
// shown parts so only the intended pair fuses.
export const COMPOUNDS = [
  { parts: ['BUTTER', 'FLY'], word: 'BUTTERFLY', meaning: '蝴蝶' },
  { parts: ['SUN', 'FLOWER'], word: 'SUNFLOWER', meaning: '向日葵' },
  { parts: ['FIRE', 'WORK'], word: 'FIREWORK', meaning: '烟花' },
  { parts: ['MOON', 'LIGHT'], word: 'MOONLIGHT', meaning: '月光' },
  { parts: ['RAIN', 'BOW'], word: 'RAINBOW', meaning: '彩虹' },
  { parts: ['KEY', 'BOARD'], word: 'KEYBOARD', meaning: '键盘' },
  { parts: ['FOOT', 'BALL'], word: 'FOOTBALL', meaning: '足球' },
  { parts: ['SNOW', 'MAN'], word: 'SNOWMAN', meaning: '雪人' },
  { parts: ['STAR', 'FISH'], word: 'STARFISH', meaning: '海星' },
  { parts: ['BOOK', 'CASE'], word: 'BOOKCASE', meaning: '书柜' },
  { parts: ['TOOTH', 'BRUSH'], word: 'TOOTHBRUSH', meaning: '牙刷' },
  { parts: ['WATER', 'MELON'], word: 'WATERMELON', meaning: '西瓜' },
  { parts: ['SUN', 'SHINE'], word: 'SUNSHINE', meaning: '阳光' },
  { parts: ['MOON', 'CAKE'], word: 'MOONCAKE', meaning: '月饼' },
  { parts: ['FIRE', 'FLY'], word: 'FIREFLY', meaning: '萤火虫' },
  { parts: ['RAIN', 'COAT'], word: 'RAINCOAT', meaning: '雨衣' },
  { parts: ['FOOT', 'PRINT'], word: 'FOOTPRINT', meaning: '脚印' },
  { parts: ['SNOW', 'BALL'], word: 'SNOWBALL', meaning: '雪球' },
  { parts: ['STAR', 'LIGHT'], word: 'STARLIGHT', meaning: '星光' },
  { parts: ['BOOK', 'SHOP'], word: 'BOOKSHOP', meaning: '书店' },
  { parts: ['TOOTH', 'PASTE'], word: 'TOOTHPASTE', meaning: '牙膏' },
  { parts: ['WATER', 'FALL'], word: 'WATERFALL', meaning: '瀑布' },
  { parts: ['SUN', 'SET'], word: 'SUNSET', meaning: '日落' },
  { parts: ['MOON', 'STONE'], word: 'MOONSTONE', meaning: '月光石' },
  { parts: ['FIRE', 'PLACE'], word: 'FIREPLACE', meaning: '壁炉' },
  { parts: ['RAIN', 'STORM'], word: 'RAINSTORM', meaning: '暴风雨' },
  { parts: ['FOOT', 'STEP'], word: 'FOOTSTEP', meaning: '脚步' },
  { parts: ['SNOW', 'FLAKE'], word: 'SNOWFLAKE', meaning: '雪花' },
  { parts: ['STAR', 'SHIP'], word: 'STARSHIP', meaning: '星舰' },
  { parts: ['BOOK', 'MARK'], word: 'BOOKMARK', meaning: '书签' },
  { parts: ['WATER', 'PROOF'], word: 'WATERPROOF', meaning: '防水的' },
  { parts: ['SUN', 'GLASSES'], word: 'SUNGLASSES', meaning: '太阳镜' },
  { parts: ['FIRE', 'MAN'], word: 'FIREMAN', meaning: '消防员' },
  { parts: ['RAIN', 'FALL'], word: 'RAINFALL', meaning: '降雨' },
  { parts: ['FOOT', 'PATH'], word: 'FOOTPATH', meaning: '小径' },
  { parts: ['SNOW', 'STORM'], word: 'SNOWSTORM', meaning: '暴风雪' },
  { parts: ['STAR', 'DUST'], word: 'STARDUST', meaning: '星尘' },
  { parts: ['BOOK', 'WORM'], word: 'BOOKWORM', meaning: '书虫' },
  { parts: ['WATER', 'WAY'], word: 'WATERWAY', meaning: '水道' },
  { parts: ['SUN', 'RISE'], word: 'SUNRISE', meaning: '日出' },
  { parts: ['FIRE', 'HOUSE'], word: 'FIREHOUSE', meaning: '消防站' },
  { parts: ['EARTH', 'QUAKE'], word: 'EARTHQUAKE', meaning: '地震' },
  { parts: ['SEA', 'SHORE'], word: 'SEASHORE', meaning: '海岸' },
  { parts: ['TEA', 'CUP'], word: 'TEACUP', meaning: '茶杯' },
  { parts: ['CUP', 'CAKE'], word: 'CUPCAKE', meaning: '纸杯蛋糕' },
  { parts: ['HAND', 'BAG'], word: 'HANDBAG', meaning: '手提包' },
  { parts: ['HAND', 'SHAKE'], word: 'HANDSHAKE', meaning: '握手' },
  { parts: ['EYE', 'BALL'], word: 'EYEBALL', meaning: '眼球' },
  { parts: ['EYE', 'BROW'], word: 'EYEBROW', meaning: '眉毛' },
  { parts: ['BACK', 'PACK'], word: 'BACKPACK', meaning: '背包' },
  { parts: ['BACK', 'YARD'], word: 'BACKYARD', meaning: '后院' },
  { parts: ['PAN', 'CAKE'], word: 'PANCAKE', meaning: '煎饼' },
  { parts: ['MILK', 'SHAKE'], word: 'MILKSHAKE', meaning: '奶昔' },
  { parts: ['DOOR', 'BELL'], word: 'DOORBELL', meaning: '门铃' },
  { parts: ['DOOR', 'WAY'], word: 'DOORWAY', meaning: '门口' },
  { parts: ['HEAD', 'PHONE'], word: 'HEADPHONE', meaning: '耳机' },
  { parts: ['HEAD', 'LINE'], word: 'HEADLINE', meaning: '标题' },
  { parts: ['PLAY', 'GROUND'], word: 'PLAYGROUND', meaning: '游乐场' },
  { parts: ['PLAY', 'ROOM'], word: 'PLAYROOM', meaning: '游戏室' },
  { parts: ['GOLD', 'FISH'], word: 'GOLDFISH', meaning: '金鱼' },
  { parts: ['JELLY', 'FISH'], word: 'JELLYFISH', meaning: '水母' },
  { parts: ['BASKET', 'BALL'], word: 'BASKETBALL', meaning: '篮球' },
  { parts: ['BASE', 'BALL'], word: 'BASEBALL', meaning: '棒球' },
  { parts: ['HOME', 'WORK'], word: 'HOMEWORK', meaning: '家庭作业' },
  { parts: ['HOME', 'TOWN'], word: 'HOMETOWN', meaning: '家乡' },
];

// Every part that appears in the list, for picking distractors.
export const ALL_PARTS = [...new Set(COMPOUNDS.flatMap((c) => c.parts))];

// A lookup for "does part A + part B (either order) make a real compound word?".
// The key is the two parts joined in sorted order so BUTTER+FLY and FLY+BUTTER match.
const keyOf = (a, b) => [a, b].sort().join('+');
export const COMPOUND_KEYS = new Set(COMPOUNDS.map((c) => keyOf(c.parts[0], c.parts[1])));

/** Find the compound word made by parts `a` and `b` (either order), or null. */
export function findCompound(a, b) {
  if (a === b) return null;
  if (!COMPOUND_KEYS.has(keyOf(a, b))) return null;
  return COMPOUNDS.find((c) => keyOf(c.parts[0], c.parts[1]) === keyOf(a, b)) ?? null;
}
