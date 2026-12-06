// ====== EDIT HERE ======
// Your Discord invite link (Server settings → Invite people → "never expires").
const DISCORD_INVITE = "https://discord.gg/kHFd9Avuga";

// Visitor stats (free, no cookies): your GoatCounter name, e.g. "lou-shaders"
// → stats at https://lou-shaders.goatcounter.com. Leave empty to turn counting off.
const GOATCOUNTER = "";

// Photos: put a screenshot for each preset into the "images" folder, e.g.
//   presets/Rainbow Collection by Lou - 1 Red.ini  →  images/Rainbow-Collection-1-Red.jpg
// Until a photo exists, a colour swatch is shown instead.
// =======================

const COLLECTIONS = [
  { name: "Signature", horse: "Hanoverian", tag: "light", blurb: "Where it all started: a soft, bright pink sunset.", zip: null, presets: [
    { name: "Rosa Sunset by Lou", file: "Rosa Sunset by Lou.ini", color: "#ff9fcc" } ] },
  { name: "Rainbow Collection", horse: "Friesian Sport Horse", tag: "light", blurb: "Every colour of the rainbow, same dreamy look.", presets: [
    ["1 Red", "#ff5959"], ["2 Orange", "#ff8c33"], ["3 Yellow", "#ffd94d"], ["4 Green", "#66e673"],
    ["5 Blue", "#5999ff"], ["6 Indigo", "#6659f2"], ["7 Violet", "#b366ff"] ] },
  { name: "Pastel Collection", horse: "Connemara Pony", tag: "light", blurb: "Soft, milky pastel tones.", presets: [
    ["1 Pastel Pink", "#ff99c7"], ["2 Peach", "#ffb38c"], ["3 Vanilla", "#ffed99"], ["4 Mint", "#8cffcc"],
    ["5 Baby Blue", "#99d1ff"], ["6 Lilac", "#cca6ff"] ] },
  { name: "Gemstone Collection", horse: "Haflinger 2.0", tag: "light", blurb: "Rich jewel colours.", presets: [
    ["1 Ruby", "#f23359"], ["2 Topaz", "#ffb340"], ["3 Emerald", "#33d980"], ["4 Sapphire", "#3366ff"],
    ["5 Amethyst", "#a64df2"], ["6 Rose Quartz", "#ffa6bf"] ] },
  { name: "Galaxy Collection", horse: "KWPN", tag: "light", blurb: "Cosmic glow and stardust.", presets: [
    ["1 Nebula Pink", "#ff66cc"], ["2 Stardust Purple", "#b373ff"], ["3 Cosmic Blue", "#4d80ff"],
    ["4 Aurora Teal", "#4df2d9"], ["5 Supernova Gold", "#ffcc66"] ] },
  { name: "Seasons Collection", horse: "Fjord Horse", tag: "light", blurb: "One look for every season.", presets: [
    ["1 Spring", "#bfff99"], ["2 Summer", "#ffd973"], ["3 Autumn", "#ff8c40"], ["4 Winter", "#b3e0ff"] ] },
  { name: "Candy Collection", horse: "Westphalian", tag: "light", blurb: "Sweet like a candy shop.", presets: [
    ["1 Cotton Candy", "#ffb3e6"], ["2 Bubblegum", "#ff73bf"], ["3 Lemon Drop", "#fff273"],
    ["4 Peppermint", "#80ffd9"], ["5 Blueberry", "#738cff"], ["6 Watermelon", "#ff7380"] ] },
  { name: "Dungeon Collection", horse: "Shire Horse", tag: "dark", blurb: "Dark, moody and a little bit cursed.", presets: [
    ["1 Blood Red", "#d9141f"], ["2 Crimson Torch", "#ff591a"], ["3 Shadow Purple", "#8026b3"],
    ["4 Cursed Green", "#4dbf33"], ["5 Abyss Blue", "#1a40b3"], ["6 Obsidian", "#731f26"] ] },
];
