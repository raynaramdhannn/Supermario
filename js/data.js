// ============================================================
// MUSHROOM KINGDOM ARCHIVE — LOCAL DATABASE (data.js)
// ============================================================

const marioData = {
  // ── CHARACTERS ──────────────────────────────────────────
  characters: {
    retro: [
      {
        id: "mario-retro",
        name: "Mario",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        capability: "Jump, Stomp & Sprint",
        sprite:
          "https://www.mariowiki.com/images/thumb/a/a5/SMB_Mario_Jumping_Artwork.png/200px-SMB_Mario_Jumping_Artwork.png",
        fallbackEmoji: "🍄",
        description:
          "The 8-bit hero of the Mushroom Kingdom. A plumber turned champion, Mario leaps through pixel worlds to rescue Princess Peach from the clutches of Bowser.",
        stats: { power: 7, speed: 6, jump: 9 },
        tag: "HERO",
      },
      {
        id: "luigi-retro",
        name: "Luigi",
        game: "Super Mario Bros. 2 (1988)",
        era: "NES",
        capability: "High Jump & Float",
        sprite:
          "https://www.mariowiki.com/images/thumb/9/9f/SMB2_Luigi_Running_Artwork.png/200px-SMB2_Luigi_Running_Artwork.png",
        fallbackEmoji: "💚",
        description:
          "Mario's taller, greener brother. Luigi made his playable debut in SMB2 with his iconic floaty jump — misunderstood by many, celebrated by fans worldwide.",
        stats: { power: 6, speed: 5, jump: 10 },
        tag: "HERO",
      },
      {
        id: "peach-retro",
        name: "Princess Peach",
        game: "Super Mario Bros. 2 (1988)",
        era: "NES",
        capability: "Hover Float",
        sprite:
          "https://www.mariowiki.com/images/thumb/e/eb/SMB2_Peach_Artwork.png/200px-SMB2_Peach_Artwork.png",
        fallbackEmoji: "👑",
        description:
          "Ruler of the Mushroom Kingdom. In SMB2 she proved her power with an unrivaled floating ability. Usually the one in distress, but no less iconic.",
        stats: { power: 5, speed: 5, jump: 8 },
        tag: "ROYALTY",
      },
      {
        id: "toad-retro",
        name: "Toad",
        game: "Super Mario Bros. 2 (1988)",
        era: "NES",
        capability: "Super Speed & Lifting",
        sprite:
          "https://www.mariowiki.com/images/thumb/a/ae/SMB2_Toad_Artwork.png/200px-SMB2_Toad_Artwork.png",
        fallbackEmoji: "🍄",
        description:
          "The tiny but mighty Mushroom Retainer. Toad runs faster than anyone else and can lift objects with incredible ease — a speed-runner's dream character.",
        stats: { power: 9, speed: 10, jump: 5 },
        tag: "ALLY",
      },
      {
        id: "bowser-retro",
        name: "Bowser",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        capability: "Fire Breath & Brute Force",
        sprite:
          "https://www.mariowiki.com/images/thumb/f/f7/Bowser_NES.png/200px-Bowser_NES.png",
        fallbackEmoji: "🔥",
        description:
          "The King of the Koopas. Bowser has kidnapped Peach in every mainline game. His fire breath and spiked shell make him the ultimate pixelated villain.",
        stats: { power: 10, speed: 4, jump: 3 },
        tag: "VILLAIN",
      },
      {
        id: "yoshi-retro",
        name: "Yoshi",
        game: "Super Mario World (1990)",
        era: "SNES",
        capability: "Tongue Attack & Flutter Jump",
        sprite:
          "https://www.mariowiki.com/images/thumb/7/7d/SMW_Yoshi.png/200px-SMW_Yoshi.png",
        fallbackEmoji: "🦕",
        description:
          "Mario's beloved dinosaur companion from Yoshi's Island. Introduced in Super Mario World, Yoshi can swallow enemies whole and flutter-jump across gaps.",
        stats: { power: 7, speed: 7, jump: 8 },
        tag: "ALLY",
      },
    ],
    modern: [
      {
        id: "mario-modern",
        name: "Mario",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        capability: "Cappy Capture & 3D Free Movement",
        sprite:
          "https://www.mariowiki.com/images/thumb/2/22/SMO_Mario.png/200px-SMO_Mario.png",
        fallbackEmoji: "🎩",
        description:
          "The modern 3D Mario is a globetrotting explorer. With his living hat Cappy, he can capture any creature and explore massive open kingdoms filled with Power Moons.",
        stats: { power: 8, speed: 8, jump: 9 },
        tag: "HERO",
      },
      {
        id: "luigi-modern",
        name: "Luigi",
        game: "Super Mario Galaxy (2007)",
        era: "Wii",
        capability: "Higher Jump & Secret Star Hunt",
        sprite:
          "https://www.mariowiki.com/images/thumb/b/b2/SMG_Luigi.png/200px-SMG_Luigi.png",
        fallbackEmoji: "💚",
        description:
          "In Galaxy, Luigi is an unlockable hero with a higher jump and secret Power Stars. His lanky form and nervous charm have made him the internet's favorite underdog.",
        stats: { power: 6, speed: 6, jump: 10 },
        tag: "HERO",
      },
      {
        id: "peach-modern",
        name: "Princess Peach",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        capability: "Graceful Resilience",
        sprite:
          "https://www.mariowiki.com/images/thumb/d/d2/SMO_Peach.png/200px-SMO_Peach.png",
        fallbackEmoji: "👑",
        description:
          "In Odyssey, Peach ends the game on her own terms — exploring the world solo after Mario and Bowser's rivalry. A modern reimagining of a beloved ruler.",
        stats: { power: 5, speed: 6, jump: 8 },
        tag: "ROYALTY",
      },
      {
        id: "bowser-modern",
        name: "Bowser",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        capability: "Cataclysmic Power & Magic Attacks",
        sprite:
          "https://www.mariowiki.com/images/thumb/1/15/SMO_Bowser.png/200px-SMO_Bowser.png",
        fallbackEmoji: "🔥",
        description:
          "In his dapper wedding suit, Odyssey's Bowser is equal parts menacing and absurd. His final boss fight across three phases is one of gaming's finest spectacles.",
        stats: { power: 10, speed: 5, jump: 4 },
        tag: "VILLAIN",
      },
      {
        id: "rosalina-modern",
        name: "Rosalina",
        game: "Super Mario Galaxy (2007)",
        era: "Wii",
        capability: "Luma Spin & Cosmic Power",
        sprite:
          "https://www.mariowiki.com/images/thumb/5/5e/Rosalina_SMG.png/200px-Rosalina_SMG.png",
        fallbackEmoji: "⭐",
        description:
          "The ethereal guardian of the cosmos and the Comet Observatory. Rosalina's tragic storybook backstory makes her one of the most emotionally resonant characters in Mario lore.",
        stats: { power: 9, speed: 7, jump: 9 },
        tag: "COSMIC",
      },
      {
        id: "cappy-modern",
        name: "Cappy",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        capability: "Possession & Hat Throw",
        sprite:
          "https://www.mariowiki.com/images/thumb/8/8c/Cappy_Artwork_-_Super_Mario_Odyssey.png/200px-Cappy_Artwork_-_Super_Mario_Odyssey.png",
        fallbackEmoji: "🎩",
        description:
          "Mario's living hat and loyal companion. A Cap Kingdom native, Cappy grants Mario the power to capture enemies and objects — the core mechanic of Odyssey.",
        stats: { power: 8, speed: 9, jump: 7 },
        tag: "ALLY",
      },
    ],
  },

  // ── ENEMIES (BESTIARY) ────────────────────────────────────
  enemies: {
    retro: [
      {
        id: "goomba-retro",
        name: "Goomba",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        threat: "LOW",
        weakness: "Jump Stomp",
        sprite:
          "https://www.mariowiki.com/images/thumb/6/6b/SMB_Goomba.png/200px-SMB_Goomba.png",
        fallbackEmoji: "🍄",
        description:
          "The lowliest foot soldier of Bowser's army. Every Mario adventure begins with a Goomba. They walk forward. They bump into you. Simple. Iconic.",
        stats: { danger: 2, speed: 3, hp: 1 },
      },
      {
        id: "koopa-retro",
        name: "Koopa Troopa",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        threat: "MEDIUM",
        weakness: "Stomp → Shell Kick",
        sprite:
          "https://www.mariowiki.com/images/thumb/2/25/KoopaTroopaNSMBU.png/200px-KoopaTroopaNSMBU.png",
        fallbackEmoji: "🐢",
        description:
          "Bowser's shelled infantry. Stomp them and they retreat into their shell, which you can then kick as a deadly projectile through swarms of enemies.",
        stats: { danger: 4, speed: 4, hp: 2 },
      },
      {
        id: "piranha-retro",
        name: "Piranha Plant",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        threat: "MEDIUM",
        weakness: "Fireball",
        sprite:
          "https://www.mariowiki.com/images/thumb/f/f5/PiranhaPlantNSMBU.png/200px-PiranhaPlantNSMBU.png",
        fallbackEmoji: "🌿",
        description:
          "Lurking inside pipes, this snapping flora waits for the perfect moment to chomp. Never jump down a pipe without checking first.",
        stats: { danger: 5, speed: 1, hp: 2 },
      },
      {
        id: "bowserjr-retro",
        name: "Boom Boom",
        game: "Super Mario Bros. 3 (1988)",
        era: "NES",
        threat: "HIGH",
        weakness: "Three Stomps",
        sprite:
          "https://www.mariowiki.com/images/thumb/f/f5/BoomBoom_NSMBU.png/200px-BoomBoom_NSMBU.png",
        fallbackEmoji: "💥",
        description:
          "The mini-boss of every airship fortress in SMB3. Boom Boom spins his arms wildly and charges across the room. Three stomps sends him packing.",
        stats: { danger: 7, speed: 6, hp: 3 },
      },
      {
        id: "lakitu-retro",
        name: "Lakitu",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        threat: "HIGH",
        weakness: "Fireball or Jump",
        sprite:
          "https://www.mariowiki.com/images/thumb/1/15/LakituSMBDX.png/200px-LakituSMBDX.png",
        fallbackEmoji: "☁️",
        description:
          "The cloud-riding sniper of the sky. Lakitu hurls Spinies — enemies that can't be stomped — making him one of the most annoying recurring foes in Mario history.",
        stats: { danger: 7, speed: 5, hp: 2 },
      },
      {
        id: "boo-retro",
        name: "Boo",
        game: "Super Mario Bros. 3 (1988)",
        era: "NES",
        threat: "MEDIUM",
        weakness: "Light / Power Star",
        sprite:
          "https://www.mariowiki.com/images/thumb/f/f7/BooCDi.png/200px-BooCDi.png",
        fallbackEmoji: "👻",
        description:
          "The timid ghost that charges when your back is turned. Face a Boo and it hides behind its hands, frozen. Turn away and it's on you instantly. Brilliant game design.",
        stats: { danger: 5, speed: 6, hp: 0 },
      },
    ],
    modern: [
      {
        id: "goomba-modern",
        name: "Goomba",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        threat: "LOW",
        weakness: "Stomp / Cappy",
        sprite:
          "https://www.mariowiki.com/images/thumb/c/ce/SMO_Goomba.png/200px-SMO_Goomba.png",
        fallbackEmoji: "🍄",
        description:
          "Even in 3D HD, Goombas remain the quintessential starter enemy. In Odyssey they can be stacked 10-high — and yes, you can capture one and woo Peach.",
        stats: { danger: 2, speed: 3, hp: 1 },
      },
      {
        id: "banzai-modern",
        name: "Banzai Bill",
        game: "Super Mario 64 (1996)",
        era: "N64",
        threat: "HIGH",
        weakness: "Dodge",
        sprite:
          "https://www.mariowiki.com/images/thumb/5/5a/BanzaiBillSM64.png/200px-BanzaiBillSM64.png",
        fallbackEmoji: "💣",
        description:
          "A massive black bullet fired from off-screen with terrifying speed. In 3D space, Banzai Bills require precise spatial awareness and quick lateral movement to dodge.",
        stats: { danger: 8, speed: 8, hp: 0 },
      },
      {
        id: "chinchos-modern",
        name: "Fizzlit",
        game: "Super Mario Sunshine (2002)",
        era: "GCN",
        threat: "MEDIUM",
        weakness: "Water (FLUDD)",
        sprite:
          "https://www.mariowiki.com/images/thumb/b/b6/Fizzlit_artwork.png/200px-Fizzlit_artwork.png",
        fallbackEmoji: "⚡",
        description:
          "An electrified enemy unique to Sunshine that shapeshifts into coins to lure Mario. Hit by water from FLUDD they revert and scatter. Introduced a new enemy archetype.",
        stats: { danger: 5, speed: 6, hp: 2 },
      },
      {
        id: "broodal-modern",
        name: "Topper (Broodal)",
        game: "Super Mario Odyssey (2017)",
        era: "Switch",
        threat: "HIGH",
        weakness: "Cappy Deflect",
        sprite:
          "https://www.mariowiki.com/images/thumb/4/48/Topper_Artwork_-_Super_Mario_Odyssey.png/200px-Topper_Artwork_-_Super_Mario_Odyssey.png",
        fallbackEmoji: "🎩",
        description:
          "Leader of the Broodals, Bowser's elite wedding planners. Topper attacks by stacking his hats as projectiles. Each encounter scales in difficulty — a masterclass in boss design.",
        stats: { danger: 7, speed: 7, hp: 3 },
      },
      {
        id: "magikoopa-modern",
        name: "Kamek",
        game: "Super Mario World (1990 / all eras)",
        era: "Multi",
        threat: "HIGH",
        weakness: "Magic Deflection",
        sprite:
          "https://www.mariowiki.com/images/thumb/7/74/Kamek_NSMBU.png/200px-Kamek_NSMBU.png",
        fallbackEmoji: "🔮",
        description:
          "Bowser's court magikoopa and loyal caretaker since birth. Kamek can enlarge enemies, cast spells, and manipulate entire levels. One of the most plot-important villains in the series.",
        stats: { danger: 8, speed: 6, hp: 3 },
      },
      {
        id: "kingboo-modern",
        name: "King Boo",
        game: "Super Mario 64 (Big Boo Boss)",
        era: "N64",
        threat: "BOSS",
        weakness: "Power Star / Light",
        sprite:
          "https://www.mariowiki.com/images/thumb/8/8d/KingBooLM3Artwork.png/200px-KingBooLM3Artwork.png",
        fallbackEmoji: "👑",
        description:
          "The spectral sovereign ruling all Boos. In 3D games he's a terrifying presence — invisible to normal attacks. Only specific power-ups or environmental tricks can bring him down.",
        stats: { danger: 9, speed: 7, hp: 5 },
      },
    ],
  },

  // ── POWER-UPS ─────────────────────────────────────────────
  powerups: {
    retro: [
      {
        id: "mushroom-retro",
        name: "Super Mushroom",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        effect: "Grow to Super Mario",
        rarity: "COMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/a/a5/SuperMushroom.png/200px-SuperMushroom.png",
        fallbackEmoji: "🍄",
        description:
          "The most fundamental power-up in gaming history. One mushroom transforms small Mario into Super Mario, doubling his size and granting the ability to break brick blocks.",
        stats: { power: 5, duration: 10, rarity: 3 },
      },
      {
        id: "fireflower-retro",
        name: "Fire Flower",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        effect: "Shoot Fireballs",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/f/ff/FireFlower_SM3DL.png/200px-FireFlower_SM3DL.png",
        fallbackEmoji: "🌸",
        description:
          "The offensive upgrade. Fire Flower transforms Mario into Fire Mario, allowing him to hurl bouncing fireballs that defeat most enemies. A series staple since 1985.",
        stats: { power: 8, duration: 8, rarity: 5 },
      },
      {
        id: "superstar-retro",
        name: "Super Star",
        game: "Super Mario Bros. (1985)",
        era: "NES",
        effect: "Temporary Invincibility",
        rarity: "RARE",
        sprite:
          "https://www.mariowiki.com/images/thumb/3/3b/StarmanSMB.png/200px-StarmanSMB.png",
        fallbackEmoji: "⭐",
        description:
          "Invincibility in star form. The iconic jingle triggers as Mario flashes through colors, destroying every enemy he touches. Pure joy condensed into 15 seconds of gameplay.",
        stats: { power: 10, duration: 3, rarity: 8 },
      },
      {
        id: "raccoon-retro",
        name: "Super Leaf (Raccoon)",
        game: "Super Mario Bros. 3 (1988)",
        era: "NES",
        effect: "Tail Attack & Fly",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/6/67/SuperLeafSM3DL.png/200px-SuperLeafSM3DL.png",
        fallbackEmoji: "🍃",
        description:
          "SMB3's defining power-up. The Super Leaf gives Mario a raccoon tail to whack enemies and, with enough runway speed, achieve full sustained flight. A game-changer.",
        stats: { power: 7, duration: 9, rarity: 6 },
      },
      {
        id: "cape-retro",
        name: "Cape Feather",
        game: "Super Mario World (1990)",
        era: "SNES",
        capability: "Cape Spin & Sustained Flight",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/9/90/CapeFeatherNSMBU.png/200px-CapeFeatherNSMBU.png",
        fallbackEmoji: "🪶",
        description:
          "Super Mario World's answer to the Super Leaf. The Cape Feather enables a spin attack and — with skilled wave-flying technique — near-infinite horizontal flight across entire levels.",
        stats: { power: 8, duration: 10, rarity: 6 },
      },
      {
        id: "frog-retro",
        name: "Frog Suit",
        game: "Super Mario Bros. 3 (1988)",
        era: "NES",
        effect: "Swim Boost & Hop",
        rarity: "RARE",
        sprite:
          "https://www.mariowiki.com/images/thumb/b/b9/FrogMarioSMB3.png/200px-FrogMarioSMB3.png",
        fallbackEmoji: "🐸",
        description:
          "The swimmer's dream. In water the Frog Suit gives Mario unprecedented directional control. On land it's awkward — but specific underwater levels make it absolutely essential.",
        stats: { power: 6, duration: 8, rarity: 7 },
      },
    ],
    modern: [
      {
        id: "mushroom-modern",
        name: "Super Mushroom",
        game: "Super Mario 3D World (2013)",
        era: "Wii U",
        effect: "Grow to Super Mario",
        rarity: "COMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/a/a5/SuperMushroom.png/200px-SuperMushroom.png",
        fallbackEmoji: "🍄",
        description:
          "Still fundamental after 40 years. The Super Mushroom appears in every mainline game and remains the foundation of Mario's power-up philosophy — simple, clear, effective.",
        stats: { power: 5, duration: 10, rarity: 3 },
      },
      {
        id: "metalcap-modern",
        name: "Metal Cap",
        game: "Super Mario 64 (1996)",
        era: "N64",
        effect: "Metal Transformation",
        rarity: "RARE",
        sprite:
          "https://www.mariowiki.com/images/thumb/1/14/MetalCapSM64.png/200px-MetalCapSM64.png",
        fallbackEmoji: "⚙️",
        description:
          "Mario's first true 3D transformation. The Metal Cap turns Mario into gleaming chrome — immune to most damage, able to walk underwater, and impervious to enemy attacks. Iconic.",
        stats: { power: 9, duration: 4, rarity: 8 },
      },
      {
        id: "fludd-modern",
        name: "F.L.U.D.D.",
        game: "Super Mario Sunshine (2002)",
        era: "GCN",
        effect: "Water Jets, Rocket & Turbo Nozzle",
        rarity: "UNIQUE",
        sprite:
          "https://www.mariowiki.com/images/thumb/6/65/FLUDD_artwork.png/200px-FLUDD_artwork.png",
        fallbackEmoji: "💧",
        description:
          "The most divisive power-up in Mario history. F.L.U.D.D. is a talking backpack water pump that redefines platforming. Its nozzle variants — Hover, Rocket, Turbo — each open new traversal possibilities.",
        stats: { power: 7, duration: 9, rarity: 9 },
      },
      {
        id: "iceflower-modern",
        name: "Ice Flower",
        game: "Super Mario Galaxy (2007)",
        era: "Wii",
        effect: "Freeze Enemies into Platforms",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/b/b8/IceFlowerSMG2.png/200px-IceFlowerSMG2.png",
        fallbackEmoji: "❄️",
        description:
          "Galaxy's chilling counterpart to the Fire Flower. Ice Mario can freeze enemies solid and use them as platforms — adding puzzle elements to combat in a way the Fire Flower never could.",
        stats: { power: 7, duration: 6, rarity: 6 },
      },
      {
        id: "catsuit-modern",
        name: "Cat Bell",
        game: "Super Mario 3D World (2013)",
        era: "Wii U",
        effect: "Claw Attack & Wall Climb",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/e/e2/CatMarioSM3DW.png/200px-CatMarioSM3DW.png",
        fallbackEmoji: "🐱",
        description:
          "Possibly the most versatile power-up in 3D Mario. Cat Mario can climb any surface — even the Goal Pole — and dive-scratch enemies. Beloved for its utility and sheer adorability.",
        stats: { power: 8, duration: 8, rarity: 5 },
      },
      {
        id: "elephant-modern",
        name: "Elephant Fruit",
        game: "Super Mario Bros. Wonder (2023)",
        era: "Switch",
        effect: "Trunk Spray & Ground Pound Quake",
        rarity: "UNCOMMON",
        sprite:
          "https://www.mariowiki.com/images/thumb/e/ec/Elephant_Fruit.png/200px-Elephant_Fruit.png",
        fallbackEmoji: "🐘",
        description:
          "The flagship transformation of 2023's Wonder. Elephant Mario is massive, powerful, and can suck up water to spray at enemies or fill pipes. Fresh, funny, and functionally brilliant.",
        stats: { power: 9, duration: 7, rarity: 6 },
      },
    ],
  },

  // ── MAINLINE GAMES TIMELINE ─────────────────────────────
  games: [
    { year: 1985, title: "Super Mario Bros.", platform: "NES", era: "2D" },
    { year: 1988, title: "Super Mario Bros. 2", platform: "NES", era: "2D" },
    { year: 1988, title: "Super Mario Bros. 3", platform: "NES", era: "2D" },
    { year: 1990, title: "Super Mario World", platform: "SNES", era: "2D" },
    { year: 1996, title: "Super Mario 64", platform: "N64", era: "3D" },
    { year: 2002, title: "Super Mario Sunshine", platform: "GCN", era: "3D" },
    { year: 2007, title: "Super Mario Galaxy", platform: "Wii", era: "3D" },
    { year: 2010, title: "Super Mario Galaxy 2", platform: "Wii", era: "3D" },
    { year: 2013, title: "Super Mario 3D World", platform: "Wii U", era: "3D" },
    { year: 2017, title: "Super Mario Odyssey", platform: "Switch", era: "3D" },
    {
      year: 2023,
      title: "Super Mario Bros. Wonder",
      platform: "Switch",
      era: "2D",
    },
  ],
};
