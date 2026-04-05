// =====================
// DATA (first 20 elements; includes group/period for Level 4)
// =====================
const ELEMENTS = [
  { number: 1, symbol: "H", name: "Hydrogen" },
  { number: 2, symbol: "He", name: "Helium" },
  { number: 3, symbol: "Li", name: "Lithium" },
  { number: 4, symbol: "Be", name: "Beryllium" },
  { number: 5, symbol: "B", name: "Boron" },
  { number: 6, symbol: "C", name: "Carbon" },
  { number: 7, symbol: "N", name: "Nitrogen" },
  { number: 8, symbol: "O", name: "Oxygen" },
  { number: 9, symbol: "F", name: "Fluorine" },
  { number: 10, symbol: "Ne", name: "Neon" },
  { number: 11, symbol: "Na", name: "Sodium" },
  { number: 12, symbol: "Mg", name: "Magnesium" },
  { number: 13, symbol: "Al", name: "Aluminium" },
  { number: 14, symbol: "Si", name: "Silicon" },
  { number: 15, symbol: "P", name: "Phosphorus" },
  { number: 16, symbol: "S", name: "Sulfur" },
  { number: 17, symbol: "Cl", name: "Chlorine" },
  { number: 18, symbol: "Ar", name: "Argon" },
  { number: 19, symbol: "K", name: "Potassium" },
  { number: 20, symbol: "Ca", name: "Calcium" },
  { number: 21, symbol: "Sc", name: "Scandium" },
  { number: 22, symbol: "Ti", name: "Titanium" },
  { number: 23, symbol: "V", name: "Vanadium" },
  { number: 24, symbol: "Cr", name: "Chromium" },
  { number: 25, symbol: "Mn", name: "Manganese" },
  { number: 26, symbol: "Fe", name: "Iron" },
  { number: 27, symbol: "Co", name: "Cobalt" },
  { number: 28, symbol: "Ni", name: "Nickel" },
  { number: 29, symbol: "Cu", name: "Copper" },
  { number: 30, symbol: "Zn", name: "Zinc" },
  { number: 31, symbol: "Ga", name: "Gallium" },
  { number: 32, symbol: "Ge", name: "Germanium" },
  { number: 33, symbol: "As", name: "Arsenic" },
  { number: 34, symbol: "Se", name: "Selenium" },
  { number: 35, symbol: "Br", name: "Bromine" },
  { number: 36, symbol: "Kr", name: "Krypton" },
  { number: 37, symbol: "Rb", name: "Rubidium" },
  { number: 38, symbol: "Sr", name: "Strontium" },
  { number: 39, symbol: "Y", name: "Yttrium" },
  { number: 40, symbol: "Zr", name: "Zirconium" },
  { number: 41, symbol: "Nb", name: "Niobium" },
  { number: 42, symbol: "Mo", name: "Molybdenum" },
  { number: 43, symbol: "Tc", name: "Technetium" },
  { number: 44, symbol: "Ru", name: "Ruthenium" },
  { number: 45, symbol: "Rh", name: "Rhodium" },
  { number: 46, symbol: "Pd", name: "Palladium" },
  { number: 47, symbol: "Ag", name: "Silver" },
  { number: 48, symbol: "Cd", name: "Cadmium" },
  { number: 49, symbol: "In", name: "Indium" },
  { number: 50, symbol: "Sn", name: "Tin" },
  { number: 51, symbol: "Sb", name: "Antimony" },
  { number: 52, symbol: "Te", name: "Tellurium" },
  { number: 53, symbol: "I", name: "Iodine" },
  { number: 54, symbol: "Xe", name: "Xenon" },
  { number: 55, symbol: "Cs", name: "Caesium" },
  { number: 56, symbol: "Ba", name: "Barium" },
  { number: 57, symbol: "La", name: "Lanthanum" },
  { number: 58, symbol: "Ce", name: "Cerium" },
  { number: 59, symbol: "Pr", name: "Praseodymium" },
  { number: 60, symbol: "Nd", name: "Neodymium" },
  { number: 61, symbol: "Pm", name: "Promethium" },
  { number: 62, symbol: "Sm", name: "Samarium" },
  { number: 63, symbol: "Eu", name: "Europium" },
  { number: 64, symbol: "Gd", name: "Gadolinium" },
  { number: 65, symbol: "Tb", name: "Terbium" },
  { number: 66, symbol: "Dy", name: "Dysprosium" },
  { number: 67, symbol: "Ho", name: "Holmium" },
  { number: 68, symbol: "Er", name: "Erbium" },
  { number: 69, symbol: "Tm", name: "Thulium" },
  { number: 70, symbol: "Yb", name: "Ytterbium" },
  { number: 71, symbol: "Lu", name: "Lutetium" },
  { number: 72, symbol: "Hf", name: "Hafnium" },
  { number: 73, symbol: "Ta", name: "Tantalum" },
  { number: 74, symbol: "W", name: "Tungsten" },
  { number: 75, symbol: "Re", name: "Rhenium" },
  { number: 76, symbol: "Os", name: "Osmium" },
  { number: 77, symbol: "Ir", name: "Iridium" },
  { number: 78, symbol: "Pt", name: "Platinum" },
  { number: 79, symbol: "Au", name: "Gold" },
  { number: 80, symbol: "Hg", name: "Mercury" },
  { number: 81, symbol: "Tl", name: "Thallium" },
  { number: 82, symbol: "Pb", name: "Lead" },
  { number: 83, symbol: "Bi", name: "Bismuth" },
  { number: 84, symbol: "Po", name: "Polonium" },
  { number: 85, symbol: "At", name: "Astatine" },
  { number: 86, symbol: "Rn", name: "Radon" },
  { number: 87, symbol: "Fr", name: "Francium" },
  { number: 88, symbol: "Ra", name: "Radium" },
  { number: 89, symbol: "Ac", name: "Actinium" },
  { number: 90, symbol: "Th", name: "Thorium" },
  { number: 91, symbol: "Pa", name: "Protactinium" },
  { number: 92, symbol: "U", name: "Uranium" },
  { number: 93, symbol: "Np", name: "Neptunium" },
  { number: 94, symbol: "Pu", name: "Plutonium" },
  { number: 95, symbol: "Am", name: "Americium" },
  { number: 96, symbol: "Cm", name: "Curium" },
  { number: 97, symbol: "Bk", name: "Berkelium" },
  { number: 98, symbol: "Cf", name: "Californium" },
  { number: 99, symbol: "Es", name: "Einsteinium" },
  { number: 100, symbol: "Fm", name: "Fermium" },
  { number: 101, symbol: "Md", name: "Mendelevium" },
  { number: 102, symbol: "No", name: "Nobelium" },
  { number: 103, symbol: "Lr", name: "Lawrencium" },
  { number: 104, symbol: "Rf", name: "Rutherfordium" },
  { number: 105, symbol: "Db", name: "Dubnium" },
  { number: 106, symbol: "Sg", name: "Seaborgium" },
  { number: 107, symbol: "Bh", name: "Bohrium" },
  { number: 108, symbol: "Hs", name: "Hassium" },
  { number: 109, symbol: "Mt", name: "Meitnerium" },
  { number: 110, symbol: "Ds", name: "Darmstadtium" },
  { number: 111, symbol: "Rg", name: "Roentgenium" },
  { number: 112, symbol: "Cn", name: "Copernicium" },
  { number: 113, symbol: "Nh", name: "Nihonium" },
  { number: 114, symbol: "Fl", name: "Flerovium" },
  { number: 115, symbol: "Mc", name: "Moscovium" },
  { number: 116, symbol: "Lv", name: "Livermorium" },
  { number: 117, symbol: "Ts", name: "Tennessine" },
  { number: 118, symbol: "Og", name: "Oganesson" },
];

// Elements that have atomic weights defined (Level 5 uses this list)
const WEIGHTED_ELEMENTS = [
  { number: 1,  symbol: "H",  name: "Hydrogen",   weight: 1.008 },
  { number: 2,  symbol: "He", name: "Helium",     weight: 4.0026 },
  { number: 3,  symbol: "Li", name: "Lithium",    weight: 6.94 },
  { number: 4,  symbol: "Be", name: "Beryllium",  weight: 9.0122 },
  { number: 5,  symbol: "B",  name: "Boron",      weight: 10.81 },
  { number: 6,  symbol: "C",  name: "Carbon",     weight: 12.011 },
  { number: 7,  symbol: "N",  name: "Nitrogen",   weight: 14.007 },
  { number: 8,  symbol: "O",  name: "Oxygen",     weight: 15.999 },
  { number: 9,  symbol: "F",  name: "Fluorine",   weight: 18.998 },
  { number: 10, symbol: "Ne", name: "Neon",       weight: 20.180 },
  { number: 11, symbol: "Na", name: "Sodium",     weight: 22.990 },
  { number: 12, symbol: "Mg", name: "Magnesium",  weight: 24.305 },
  { number: 13, symbol: "Al", name: "Aluminium",  weight: 26.982 },
  { number: 14, symbol: "Si", name: "Silicon",    weight: 28.085 },
  { number: 15, symbol: "P",  name: "Phosphorus", weight: 30.974 },
  { number: 16, symbol: "S",  name: "Sulfur",     weight: 32.06 },
  { number: 17, symbol: "Cl", name: "Chlorine",   weight: 35.45 },
  { number: 18, symbol: "Ar", name: "Argon",      weight: 39.948 },
  { number: 19, symbol: "K",  name: "Potassium",  weight: 39.098 },
  { number: 20, symbol: "Ca", name: "Calcium",    weight: 40.078 },
];


// =====================
// HELPERS
// =====================
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom(arr) {
  return arr[(Math.random() * arr.length) | 0];
}

function sampleDistinct(pool, count, excludeItem) {
  const candidates = pool.filter((x) => x !== excludeItem);
  shuffle(candidates);
  return candidates.slice(0, count);
}

// Simple button
function makeButton(scene, x, y, w, h, label, onClick) {
  const bg = scene.add
    .rectangle(x, y, w, h, 0x1b2a4a, 1)
    .setStrokeStyle(2, 0x7aa2ff, 1)
    .setInteractive({ useHandCursor: true });

  const txt = scene.add
    .text(x, y, label, {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "18px",
      color: "#eaf0ff",
      align: "center",
      wordWrap: { width: w - 24 },
    })
    .setOrigin(0.5);

  bg.on("pointerdown", () => onClick?.());
  bg.on("pointerover", () => bg.setFillStyle(0x22365e, 1));
  bg.on("pointerout", () => bg.setFillStyle(0x1b2a4a, 1));

  return {
    bg,
    txt,
    setText(newLabel) { txt.setText(newLabel); },
    setEnabled(enabled) {
      bg.disableInteractive();
      if (enabled) bg.setInteractive({ useHandCursor: true });
      bg.setAlpha(enabled ? 1 : 0.55);
      txt.setAlpha(enabled ? 1 : 0.55);
    },
    flash(colorHex) {
      bg.setFillStyle(colorHex, 1);
      scene.time.delayedCall(250, () => bg.setFillStyle(0x1b2a4a, 1));
    },
    destroy() { bg.destroy(); txt.destroy(); },
  };
}

function headerTextStyle(size = 26) {
  return {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
    fontSize: `${size}px`,
    color: "#ffffff",
    align: "center",
  };
}

function smallTextStyle(size = 16) {
  return {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
    fontSize: `${size}px`,
    color: "#b9d3ff",
  };
}

// =====================
// SCENES
// =====================

// ---- Main Menu ----
class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, 32, "Periodic Trainer", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "28px",
      color: "#9ec1ff",
    }).setOrigin(0.5, 0);

    this.add.text(width / 2, 84, "Choose a difficulty level", smallTextStyle(16))
      .setOrigin(0.5);

    const btnW = width - 80;
    const btnH = 70;
    const startY = 160;
    const gap = 18;

    const levels = [
      {
        title: "Level 1 — Symbol → Element Name",
        subtitle: "Given Fe, pick Iron (name)",
        go: () => this.scene.start("QuizScene", { mode: "SYMBOL_TO_NAME" }),
      },
      {
        title: "Level 2 — Name → Symbol",
        subtitle: "Given Iron, pick Fe (symbol)",
        go: () => this.scene.start("QuizScene", { mode: "NAME_TO_SYMBOL" }),
      },
      {
        title: "Level 3 — Symbol/Name → Atomic Number",
        subtitle: "Given Iron or Fe, pick 26",
        go: () => this.scene.start("QuizScene", { mode: "TO_NUMBER_MIXED" }),
      },
      {
        title: "Level 4 — Place it on the Periodic Table",
        subtitle: "Tap the correct cell (group/period)",
        go: () => this.scene.start("TableScene", { mode: "TABLE_PLACE_MIXED" }),
      },
      {
        title: "Level 5 — Name/Symbol/Number → Atomic Weight",
        subtitle: "Given Iron / Fe / 26, pick 55.845",
        go: () => this.scene.start("WeightScene"),
      },
    ];

    levels.forEach((lvl, i) => {
      const y = startY + i * (btnH + gap);
      makeButton(this, width / 2, y, btnW, btnH, `${lvl.title}\n${lvl.subtitle}`, lvl.go);
    });

    this.add.text(
      width / 2,
      height - 26,
      "Tip: Add more elements to expand levels instantly.",
      { ...smallTextStyle(14), color: "#7f9ad1" }
    ).setOrigin(0.5);
  }
}

// ---- Quiz Scene (Levels 1–3) ----
class QuizScene extends Phaser.Scene {
  constructor() {
    super("QuizScene");
    this.mode = "SYMBOL_TO_NAME";
    this.current = null;
    this.answers = [];
    this.buttons = [];
    this.score = 0;
    this.streak = 0;
    this.locked = false;
  }

  init(data) {
    this.mode = data?.mode ?? "SYMBOL_TO_NAME";
    this.score = 0;
    this.streak = 0;
    this.locked = false;
  }

  create() {
    const { width, height } = this.scale;

    // Top bar
    makeButton(this, 70, 28, 120, 44, "← Menu", () => this.scene.start("MenuScene"));

    this.titleText = this.add.text(width / 2, 22, this.modeTitle(), {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "18px",
      color: "#9ec1ff",
    }).setOrigin(0.5, 0);

    this.hud = this.add.text(16, 80, "", smallTextStyle(16));

    // Prompt panel
    this.add.rectangle(width / 2, 150, width - 40, 130, 0x111a30, 1)
      .setStrokeStyle(2, 0x2b3f70, 1);

    this.promptText = this.add.text(width / 2, 138, "", headerTextStyle(24)).setOrigin(0.5);
    this.feedbackText = this.add.text(width / 2, 205, "", smallTextStyle(16)).setOrigin(0.5);

    // Answer buttons
    const btnW = width - 60;
    const btnH = 60;
    const startY = 295;
    const gap = 16;

    this.buttons = [];
    for (let i = 0; i < 4; i++) {
      const y = startY + i * (btnH + gap);
      const btn = makeButton(this, width / 2, y, btnW, btnH, "Option", () => {
        if (this.locked) return;
        this.handleAnswer(i);
      });
      this.buttons.push(btn);
    }

    this.nextQuestion();
  }

  modeTitle() {
    switch (this.mode) {
      case "SYMBOL_TO_NAME": return "Level 1 — Symbol → Element Name";
      case "NAME_TO_SYMBOL": return "Level 2 — Name → Symbol";
      case "TO_NUMBER_MIXED": return "Level 3 — Symbol/Name → Atomic Number";
      default: return "Quiz";
    }
  }

  updateHud() {
    this.hud.setText(`Score: ${this.score}   Streak: ${this.streak}`);
  }

  buildQuestion() {
    // pick a correct element
    this.current = pickRandom(ELEMENTS);

    // Decide prompt + answer type based on mode
    if (this.mode === "SYMBOL_TO_NAME") {
      // Prompt shows symbol, answers are names
      const wrong = sampleDistinct(ELEMENTS, 3, this.current);
      this.answers = shuffle([this.current, ...wrong]).map(e => ({ label: e.name, value: e }));
      return {
        prompt: `Symbol: ${this.current.symbol}\nWhich element is it?`,
        correctValue: this.current,
      };
    }

    if (this.mode === "NAME_TO_SYMBOL") {
      // Prompt shows name, answers are symbols
      const wrong = sampleDistinct(ELEMENTS, 3, this.current);
      this.answers = shuffle([this.current, ...wrong]).map(e => ({ label: e.symbol, value: e }));
      return {
        prompt: `Name: ${this.current.name}\nWhich symbol is it?`,
        correctValue: this.current,
      };
    }

    // Level 3: number given symbol OR name (mixed prompt)
    if (this.mode === "TO_NUMBER_MIXED") {
      const useSymbol = Math.random() < 0.5;
      const prompt = useSymbol
        ? `Symbol: ${this.current.symbol}\nPick the atomic number`
        : `Name: ${this.current.name}\nPick the atomic number`;

      // answer choices are numbers
      const numbers = new Set([this.current.number]);
      while (numbers.size < 4) {
        numbers.add(pickRandom(ELEMENTS).number);
      }
      const options = shuffle([...numbers]).map(n => ({ label: String(n), value: n }));
      this.answers = options;

      return {
        prompt,
        correctValue: this.current.number,
      };
    }

    // fallback
    return { prompt: "Unknown mode", correctValue: null };
  }

  nextQuestion() {
    this.locked = false;
    this.feedbackText.setText("");
    this.updateHud();

    const q = this.buildQuestion();
    this.promptText.setText(q.prompt);
    this.correctValue = q.correctValue;

    for (let i = 0; i < 4; i++) {
      this.buttons[i].setText(this.answers[i].label);
      this.buttons[i].setEnabled(true);
    }
  }

  handleAnswer(index) {
    this.locked = true;
    for (const b of this.buttons) b.setEnabled(false);

    const chosen = this.answers[index].value;
    const correct = (chosen === this.correctValue);

    if (correct) {
      this.score += 10 + Math.min(this.streak, 10);
      this.streak += 1;
      this.feedbackText.setText(
        `✅ Correct! ${this.current.name} (${this.current.symbol}) is #${this.current.number}`
      );
      this.buttons[index].flash(0x1f7a3a);
    } else {
      this.streak = 0;

      // Find correct index
      const correctIdx = this.answers.findIndex(a => a.value === this.correctValue);
      if (correctIdx >= 0) this.buttons[correctIdx].flash(0x1f7a3a);

      this.buttons[index].flash(0x7a1f2a);
      this.feedbackText.setText(
        `❌ Nope — ${this.current.name} (${this.current.symbol}) is #${this.current.number}`
      );
    }

    this.updateHud();
    this.time.delayedCall(900, () => this.nextQuestion());
  }
}

// ---- Table Scene (Level 4) ----
class TableScene extends Phaser.Scene {
  constructor() {
    super("TableScene");
    this.current = null;
    this.score = 0;
    this.streak = 0;
    this.locked = false;
    this.cells = []; // clickable cells only
  }

  init(data) {
    this.score = 0;
    this.streak = 0;
    this.locked = false;
  }

  // --- Layout map: number -> position in the poster-style table ---
  // Main grid positions use: { area:"main", period:1-7, group:1-18 }
  // f-block positions use: { area:"f", row:"lan"|"act", index:0-13 }
  buildPositionMap() {
    const map = new Map();

    // Helper to add a row: list of [group, atomicNumber]
    const put = (period, group, num) => map.set(num, { area: "main", period, group });

    // Period 1
    put(1, 1, 1);
    put(1, 18, 2);

    // Period 2
    put(2, 1, 3);  put(2, 2, 4);
    put(2, 13, 5); put(2, 14, 6); put(2, 15, 7); put(2, 16, 8); put(2, 17, 9); put(2, 18, 10);

    // Period 3
    put(3, 1, 11); put(3, 2, 12);
    put(3, 13, 13); put(3, 14, 14); put(3, 15, 15); put(3, 16, 16); put(3, 17, 17); put(3, 18, 18);

    // Period 4
    put(4, 1, 19); put(4, 2, 20);
    put(4, 3, 21); put(4, 4, 22); put(4, 5, 23); put(4, 6, 24); put(4, 7, 25); put(4, 8, 26);
    put(4, 9, 27); put(4, 10, 28); put(4, 11, 29); put(4, 12, 30);
    put(4, 13, 31); put(4, 14, 32); put(4, 15, 33); put(4, 16, 34); put(4, 17, 35); put(4, 18, 36);

    // Period 5
    put(5, 1, 37); put(5, 2, 38);
    put(5, 3, 39); put(5, 4, 40); put(5, 5, 41); put(5, 6, 42); put(5, 7, 43); put(5, 8, 44);
    put(5, 9, 45); put(5, 10, 46); put(5, 11, 47); put(5, 12, 48);
    put(5, 13, 49); put(5, 14, 50); put(5, 15, 51); put(5, 16, 52); put(5, 17, 53); put(5, 18, 54);

    // Period 6 (main grid uses La/Lu convention like many posters: Lu in group 3; f-block separated)
    put(6, 1, 55); put(6, 2, 56);
    put(6, 3, 71); // Lu (common poster layout)
    put(6, 4, 72); put(6, 5, 73); put(6, 6, 74); put(6, 7, 75); put(6, 8, 76);
    put(6, 9, 77); put(6, 10, 78); put(6, 11, 79); put(6, 12, 80);
    put(6, 13, 81); put(6, 14, 82); put(6, 15, 83); put(6, 16, 84); put(6, 17, 85); put(6, 18, 86);

    // Period 7 (main grid uses Lr in group 3; f-block separated)
    put(7, 1, 87); put(7, 2, 88);
    put(7, 3, 103); // Lr
    put(7, 4, 104); put(7, 5, 105); put(7, 6, 106); put(7, 7, 107); put(7, 8, 108);
    put(7, 9, 109); put(7, 10, 110); put(7, 11, 111); put(7, 12, 112);
    put(7, 13, 113); put(7, 14, 114); put(7, 15, 115); put(7, 16, 116); put(7, 17, 117); put(7, 18, 118);

    // f-block rows (La..Yb) and (Ac..No)
    for (let i = 0; i < 14; i++) {
      map.set(57 + i, { area: "f", row: "lan", index: i }); // 57..70
      map.set(89 + i, { area: "f", row: "act", index: i }); // 89..102
    }

    return map;
  }

  // Determine block color (match your poster vibe)
  getBlockForElement(num) {
    // f-block
    if ((num >= 57 && num <= 70) || (num >= 89 && num <= 102)) return "f";

    // s-block: groups 1-2 + He (we treat He as s-block color like your example)
    // We’ll infer based on position once we have it; fallback: H/He, alkali/alkaline.
    if (num === 1 || num === 2) return "s";
    if (num === 3 || num === 4 || num === 11 || num === 12 || num === 19 || num === 20 ||
        num === 37 || num === 38 || num === 55 || num === 56 || num === 87 || num === 88) return "s";

    // d-block: 21-30, 39-48, 72-80, 104-112, etc.
    // p-block otherwise for the remaining main-grid elements (13-18 groups)
    // This heuristic is correct for the normal table layout we’re using.
    if (
      (num >= 21 && num <= 30) ||
      (num >= 39 && num <= 48) ||
      (num >= 72 && num <= 80) ||
      (num >= 104 && num <= 112) ||
      (num >= 40 && num <= 48) ||
      (num >= 22 && num <= 30)
    ) return "d";

    return "p";
  }

  create() {
    const { width, height } = this.scale;

    // UI
    makeButton(this, 70, 28, 120, 44, "← Menu", () => this.scene.start("MenuScene"));
    this.add.text(width / 2, 22, "Level 4 — Place it on the Periodic Table", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "18px",
      color: "#9ec1ff",
    }).setOrigin(0.5, 0);

    this.hud = this.add.text(16, 80, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "16px",
      color: "#eaf0ff",
    });

    // Prompt panel
    this.add.rectangle(width / 2, 140, width - 40, 110, 0x111a30, 1)
      .setStrokeStyle(2, 0x2b3f70, 1);

    this.promptText = this.add.text(width / 2, 130, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "22px",
      color: "#ffffff",
      align: "center",
      wordWrap: { width: width - 80 },
    }).setOrigin(0.5);

    this.feedbackText = this.add.text(width / 2, 185, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "16px",
      color: "#b9d3ff",
    }).setOrigin(0.5);

    // Colors (poster-like blocks)
    this.colors = {
      s: 0xff9aa2,  // pink
      d: 0x8ec5ff,  // blue
      p: 0xfff3a1,  // yellow
      f: 0xb8f7b8,  // green
      empty: 0x0f162a,
      outline: 0x18213b,
      outlineFilled: 0x2b3f70,
      ok: 0x1f7a3a,
      bad: 0x7a1f2a,
    };

    // Build lookup tables
    const posMap = this.buildPositionMap();
    const elementByNumber = new Map(ELEMENTS.map(e => [e.number, e]));

    // Main grid config
    const groups = 18;
    const periods = 7;

    const top = 230;
    const gap = 3;

    // Reserve space for f-block rows below
    const fRowHeightReserve = 2 * (26 + gap) + 50; // 2 rows + labels spacing
    const tableHeight = height - top - fRowHeightReserve - 20;

    const cellW = Math.floor((width - 40 - (groups - 1) * gap) / groups);
    const cellH = Math.floor((tableHeight - (periods - 1) * gap) / periods);
    const tableW = groups * cellW + (groups - 1) * gap;
    const x0 = (width - tableW) / 2;

    // Draw group numbers
    for (let g = 1; g <= groups; g++) {
      const x = x0 + (g - 1) * (cellW + gap) + cellW / 2;
      this.add.text(x, top - 22, String(g), {
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        fontSize: "12px",
        color: "#7f9ad1",
      }).setOrigin(0.5);
    }

    // Draw period numbers
    for (let p = 1; p <= periods; p++) {
      const y = top + (p - 1) * (cellH + gap) + cellH / 2;
      this.add.text(x0 - 10, y, String(p), {
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        fontSize: "12px",
        color: "#7f9ad1",
      }).setOrigin(1, 0.5);
    }

    // Draw only the real element cells in the classic shape (no symbols)
    this.cells = [];
    for (const [num, pos] of posMap.entries()) {
      if (pos.area !== "main") continue;

      const e = elementByNumber.get(num);
      if (!e) continue;

      const x = x0 + (pos.group - 1) * (cellW + gap) + cellW / 2;
      const y = top + (pos.period - 1) * (cellH + gap) + cellH / 2;

      const block = this.getBlockForElement(num);
      const rect = this.add
        .rectangle(x, y, cellW, cellH, this.colors[block], 1)
        .setStrokeStyle(1, this.colors.outlineFilled, 1)
        .setInteractive({ useHandCursor: true });

      rect.on("pointerdown", () => {
        if (this.locked) return;
        this.handlePick({ area: "main", period: pos.period, group: pos.group }, rect);
      });

      this.cells.push({
        rect,
        key: `main:${pos.period}:${pos.group}`,
        answerKey: `main:${pos.period}:${pos.group}`,
        baseFill: this.colors[block],
      });
    }

    // Add the two “f-block placeholder” squares in the main table (like your poster),
    // but NOT clickable answers (they’re just visual).
    const addFPlaceholder = (period, group, label) => {
      const x = x0 + (group - 1) * (cellW + gap) + cellW / 2;
      const y = top + (period - 1) * (cellH + gap) + cellH / 2;
      this.add
        .rectangle(x, y, cellW, cellH, this.colors.f, 1)
        .setStrokeStyle(1, this.colors.outlineFilled, 1);
      this.add.text(x, y, label, {
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        fontSize: "10px",
        color: "#0b0f1a",
        align: "center",
        wordWrap: { width: cellW - 6 },
      }).setOrigin(0.5);
    };
    addFPlaceholder(6, 3, "La→Yb");
    addFPlaceholder(7, 3, "Ac→No");

    // f-block rows layout (14 columns), aligned under groups 4..17 (like many posters)
    const fTop = top + periods * (cellH + gap) + 35;
    const fCols = 14;
    const fCellW = Math.floor((width - 40 - (fCols - 1) * gap) / fCols);
    const fCellH = 26;
    const fW = fCols * fCellW + (fCols - 1) * gap;
    const fx0 = (width - fW) / 2;

    this.add.text(fx0 - 10, fTop + fCellH / 2, "Lan", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "12px",
      color: "#7f9ad1",
    }).setOrigin(1, 0.5);

    this.add.text(fx0 - 10, fTop + (fCellH + gap) + fCellH / 2, "Act", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "12px",
      color: "#7f9ad1",
    }).setOrigin(1, 0.5);

    const addFRow = (rowName, y) => {
      for (let i = 0; i < 14; i++) {
        const num = rowName === "lan" ? (57 + i) : (89 + i);
        const e = elementByNumber.get(num);
        if (!e) continue;

        const x = fx0 + i * (fCellW + gap) + fCellW / 2;
        const rect = this.add
          .rectangle(x, y, fCellW, fCellH, this.colors.f, 1)
          .setStrokeStyle(1, this.colors.outlineFilled, 1)
          .setInteractive({ useHandCursor: true });

        rect.on("pointerdown", () => {
          if (this.locked) return;
          this.handlePick({ area: "f", row: rowName, index: i }, rect);
        });

        this.cells.push({
          rect,
          key: `f:${rowName}:${i}`,
          answerKey: `f:${rowName}:${i}`,
          baseFill: this.colors.f,
        });
      }
    };

    addFRow("lan", fTop + fCellH / 2);
    addFRow("act", fTop + (fCellH + gap) + fCellH / 2);

    // Start questions
    this.nextQuestion();
  }

  updateHud() {
    this.hud.setText(`Score: ${this.score}   Streak: ${this.streak}`);
  }

  nextQuestion() {
    this.locked = false;
    this.feedbackText.setText("");
    this.updateHud();

    // Include all 118 in the question pool
    this.current = ELEMENTS[(Math.random() * ELEMENTS.length) | 0];

    const useSymbol = Math.random() < 0.5;
    this.promptText.setText(useSymbol
      ? `Tap where this element goes:\n${this.current.symbol}`
      : `Tap where this element goes:\n${this.current.name}`
    );

    // Precompute the correct “cell key”
    const posMap = this.buildPositionMap();
    const pos = posMap.get(this.current.number);

    if (!pos) {
      // Should not happen if map is complete; skip if it does.
      this.time.delayedCall(0, () => this.nextQuestion());
      return;
    }

    if (pos.area === "main") {
      this.correctKey = `main:${pos.period}:${pos.group}`;
    } else {
      this.correctKey = `f:${pos.row}:${pos.index}`;
    }
  }

  handlePick(pickedPos, rect) {
    this.locked = true;

    const pickedKey =
      pickedPos.area === "main"
        ? `main:${pickedPos.period}:${pickedPos.group}`
        : `f:${pickedPos.row}:${pickedPos.index}`;

    const correct = pickedKey === this.correctKey;

    // disable spam clicking by briefly locking; visuals reset soon
    if (correct) {
      this.score += 15 + Math.min(this.streak, 10);
      this.streak += 1;
      this.feedbackText.setText("✅ Correct!");
      rect.setFillStyle(this.colors.ok, 1);
    } else {
      this.streak = 0;
      this.feedbackText.setText("❌ Not quite.");
      rect.setFillStyle(this.colors.bad, 1);

      // highlight correct cell too
      const correctCell = this.cells.find(c => c.answerKey === this.correctKey);
      if (correctCell) correctCell.rect.setFillStyle(this.colors.ok, 1);
    }

    this.updateHud();

    // reset all cells back to their base colors then continue
    this.time.delayedCall(900, () => {
      for (const c of this.cells) {
        c.rect.setFillStyle(c.baseFill, 1);
      }
      this.nextQuestion();
    });
  }
}

// Scene 5: Atomic weights

class WeightScene extends Phaser.Scene {
  constructor() {
    super("WeightScene");
    this.current = null;
    this.answers = [];
    this.buttons = [];
    this.score = 0;
    this.streak = 0;
    this.locked = false;
  }

  create() {
    const { width, height } = this.scale;

    makeButton(this, 70, 28, 120, 44, "← Menu", () => this.scene.start("MenuScene"));

    this.add.text(width / 2, 22, "Level 5 — Atomic Weight", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "18px",
      color: "#9ec1ff",
    }).setOrigin(0.5, 0);

    this.hud = this.add.text(16, 80, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "16px",
      color: "#eaf0ff",
    });

    // Prompt panel
    this.add.rectangle(width / 2, 150, width - 40, 130, 0x111a30, 1)
      .setStrokeStyle(2, 0x2b3f70, 1);

    this.promptText = this.add.text(width / 2, 138, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "24px",
      color: "#ffffff",
      align: "center",
      wordWrap: { width: width - 80 },
    }).setOrigin(0.5);

    this.feedbackText = this.add.text(width / 2, 205, "", {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      fontSize: "16px",
      color: "#b9d3ff",
    }).setOrigin(0.5);

    // Answer buttons
    const btnW = width - 60;
    const btnH = 60;
    const startY = 295;
    const gap = 16;

    this.buttons = [];
    for (let i = 0; i < 4; i++) {
      const y = startY + i * (btnH + gap);
      const btn = makeButton(this, width / 2, y, btnW, btnH, "Option", () => {
        if (this.locked) return;
        this.handleAnswer(i);
      });
      this.buttons.push(btn);
    }

    // Guard: if list is too small
    if (!WEIGHTED_ELEMENTS || WEIGHTED_ELEMENTS.length < 4) {
      this.promptText.setText("Not enough weighted elements yet.");
      this.feedbackText.setText("Add more weights to WEIGHTED_ELEMENTS to use Level 5.");
      for (const b of this.buttons) b.setEnabled(false);
      return;
    }

    this.nextQuestion();
  }

  updateHud() {
    this.hud.setText(`Score: ${this.score}   Streak: ${this.streak}`);
  }

  fmtWeight(w) {
    // Nice display: keep up to 4 decimals, trim trailing zeros
    const s = Number(w).toFixed(4);
    return s.replace(/\.?0+$/, "");
  }

  nextQuestion() {
    this.locked = false;
    this.feedbackText.setText("");
    this.updateHud();

    // pick random element with a defined weight
    this.current = WEIGHTED_ELEMENTS[(Math.random() * WEIGHTED_ELEMENTS.length) | 0];

    // Prompt type: name OR symbol OR number
    const r = Math.random();
    let prompt;
    if (r < 0.34) prompt = `Name: ${this.current.name}\nPick the atomic weight`;
    else if (r < 0.67) prompt = `Symbol: ${this.current.symbol}\nPick the atomic weight`;
    else prompt = `Atomic Number: ${this.current.number}\nPick the atomic weight`;

    this.promptText.setText(prompt);

    // Build answer set: correct + 3 wrong weights from other elements
    const wrongEls = sampleDistinct(WEIGHTED_ELEMENTS, 3, this.current);
    const options = shuffle([this.current, ...wrongEls]).map(e => ({
      label: this.fmtWeight(e.weight),
      value: e.weight,
      element: e,
    }));

    this.answers = options;

    for (let i = 0; i < 4; i++) {
      this.buttons[i].setText(this.answers[i].label);
      this.buttons[i].setEnabled(true);
    }
  }

  handleAnswer(index) {
    this.locked = true;
    for (const b of this.buttons) b.setEnabled(false);

    const chosen = this.answers[index].value;
    const correct = chosen === this.current.weight;

    if (correct) {
      this.score += 12 + Math.min(this.streak, 10);
      this.streak += 1;
      this.feedbackText.setText(
        `✅ Correct! ${this.current.name} (${this.current.symbol}) ≈ ${this.fmtWeight(this.current.weight)}`
      );
      this.buttons[index].flash(0x1f7a3a);
    } else {
      this.streak = 0;
      this.feedbackText.setText(
        `❌ Nope — ${this.current.name} (${this.current.symbol}) ≈ ${this.fmtWeight(this.current.weight)}`
      );
      this.buttons[index].flash(0x7a1f2a);

      const correctIdx = this.answers.findIndex(a => a.value === this.current.weight);
      if (correctIdx >= 0) this.buttons[correctIdx].flash(0x1f7a3a);
    }

    this.updateHud();
    this.time.delayedCall(900, () => this.nextQuestion());
  }
}

// =====================
// GAME CONFIG
// =====================
const config = {
  type: Phaser.AUTO,
  parent: "game",      // if you used the #game div from earlier; safe either way
  width: 520,
  height: 700,
  backgroundColor: "#0b0f1a",
  scene: [MenuScene, QuizScene, TableScene, WeightScene],
};

new Phaser.Game(config);

// Optional: remove fallback text once Phaser starts
document.getElementById("fallback")?.remove();