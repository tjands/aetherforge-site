// All game copy lives here so you can edit text without touching layout.
// Drawn from steam_store_page.md. Lines that were marked [CHECK] there are kept soft.

export const IMG = "images/";
export const features = [
  {
    title: "Fly it like you mean it",
    body: "Full 6DoF Newtonian flight. Flight Assist keeps you steady; switch it off to drift, flip and burn. Shunt power between Systems, Engines and Weapons, and watch your heat.",
  },
  {
    title: "Dock by hand",
    body: "Request a pad, thread the approach gates under the overhang and settle onto the clamps. Come in too hard and you'll feel it.",
  },
  {
    title: "Step out of the cockpit",
    body: "Unbuckle, climb down the ladder and walk the concourse. Drink in the Slag Pit, haggle with the Union foreman, and walk every deck of your own ship.",
  },
  {
    title: "Fight smart, not fast",
    body: "When the airlock blows, lead your away-team through derelicts held by Reaver boarders, rogue loader mechs and things that come out of the Veil. Bring a familiar.",
  },
];

// x / y are positions on the star chart, in a 0–100 box.
export const systems = [
  { id: "boneyard", name: "Boneyard-99", x: 50, y: 54, home: true,
    body: "The wreck ring where it starts. Union salvagers cut a living from dead carriers and burned-out convoys, and the Boneyard Berth takes anyone who can pay for a pad." },
  { id: "hephaestus", name: "Hephaestus Binary", x: 20, y: 24,
    body: "Obsidian forges under two suns, where the last Aether is worked into something that might outlast it." },
  { id: "maw", name: "The Iron Maw", x: 82, y: 22,
    body: "A Reaver carrier-city, lashed together from whatever its people have taken. Every berth there has a price, and not all of them are paid in credits." },
  { id: "gath", name: "Gath-Red", x: 86, y: 72,
    body: "The Krell fortress-world. Oaths are made here, and broken ones are remembered." },
  { id: "oakhaven", name: "Oakhaven-9", x: 16, y: 78,
    body: "An ice moon sheltering under a capsized dreadnought. Someone is still broadcasting from inside the hull." },
  { id: "talos", name: "Talos Nebula", x: 52, y: 90,
    body: "Fog-drowned ruins where Precursor data-cores still hum, waiting for someone foolish enough to listen." },
];

export const crew = [
  { id: "sera", name: "Sera Vance", role: "Ex-Core tactical intelligence",
    body: "Stranded in a dead hull and allergic to dying in one. She's read your file, and she has notes." },
  { id: "krag", name: "Krag", role: "Krell heavy-weapons vanguard",
    body: "Between oaths. He guards an airlock because nobody paid him to stand anywhere else. Yet." },
  { id: "lyra", name: "Lyra & Archimedes", role: "Sylvarian ace racer and clockwork owl",
    body: "She flies like the lanes owe her money. Archimedes keeps better time than she does, and says so." },
  { id: "nyx", name: "Nyx", role: "Illithari mystic",
    body: "Speaks straight into your mind, and can hear that your reactor sings flat." },
  { id: "vaelen", name: "Vaelen", role: "Sylvarian navigator",
    body: "Inks the Veil-currents by hand: the lanes the Core's charts never showed." },
];

export const resonances = [
  { id: "white", name: "White", colour: "#f2efe6" },
  { id: "blue", name: "Blue", colour: "#5fb4ff" },
  { id: "black", name: "Black", colour: "#8a7fa6" },
  { id: "red", name: "Red", colour: "#ff5a3c" },
  { id: "green", name: "Green", colour: "#5fd38a" },
];
