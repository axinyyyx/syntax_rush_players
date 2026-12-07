import type { CampaignLevel, DifficultyTier, LanguageId } from '../types/game';

interface RawLevel {
  title: string;
  code: string;
}

const buildLevels = (items: RawLevel[]): CampaignLevel[] =>
  items.map((item, index) => {
    let tier: DifficultyTier = 'Easy';
    let timeLimitSec: 30 | 25 | 20 = 30;
    if (index >= 10 && index < 20) {
      tier = 'Moderate';
      timeLimitSec = 25;
    } else if (index >= 20) {
      tier = 'Hard';
      timeLimitSec = 20;
    }
    return {
      index,
      title: item.title,
      code: item.code,
      tier,
      timeLimitSec,
    };
  });

const pythonRaw: RawLevel[] = [
  // Easy (01-10 • 30s)
  { title: '01. Hello World Print', code: 'print("Hello World")' },
  { title: '02. String Variable', code: 'name = "Aarav"\nprint(name)' },
  { title: '03. Sum of Two Numbers', code: 'a = 12\nb = 8\nprint(a + b)' },
  { title: '04. Type Casting Int', code: 'age = int("21")\nprint(age + 1)' },
  { title: '05. Float Precision', code: 'price = float("19.5")\nprint(price * 2)' },
  { title: '06. Boolean Flag Check', code: 'is_ready = True\nprint(str(is_ready))' },
  { title: '07. Modulo Remainder', code: 'rem = 17 % 5\nprint(rem)' },
  { title: '08. Power Exponent', code: 'sq = 4 ** 2\nprint(sq)' },
  { title: '09. Create a List', code: 'nums = [10, 20, 30]\nprint(nums[0])' },
  { title: '10. List Length', code: 'tags = ["py", "js", "css"]\nprint(len(tags))' },

  // Moderate (11-20 • 25s)
  { title: '11. If Else Branch', code: 'score = 82\nif score >= 50:\n  print("Pass")\nelse:\n  print("Retry")' },
  { title: '12. Elif Grade Tier', code: 'x = 75\nif x >= 90:\n  print("A")\nelif x >= 70:\n  print("B")' },
  { title: '13. For Range Loop', code: 'for i in range(3):\n  print(i)' },
  { title: '14. While Counter', code: 'n = 3\nwhile n > 0:\n  print(n)\n  n -= 1' },
  { title: '15. List Append Item', code: 'items = [1, 2]\nitems.append(3)\nprint(items)' },
  { title: '16. Uppercase Method', code: 'code = "rush"\nprint(code.upper())' },
  { title: '17. List Slicing', code: 'arr = [10, 20, 30, 40]\nprint(arr[1:3])' },
  { title: '18. String Slicing', code: 'word = "python"\nprint(word[:3])' },
  { title: '19. Dictionary Lookup', code: 'user = {"name": "Dev", "lvl": 5}\nprint(user["name"])' },
  { title: '20. Dict Update Key', code: 'stats = {"hp": 90}\nstats["mp"] = 40\nprint(stats)' },

  // Hard (21-30 • 20s)
  { title: '21. Define Function', code: 'def add(x, y):\n  return x + y\nprint(add(3, 4))' },
  { title: '22. Default Parameter', code: 'def greet(user="Dev"):\n  return f"Hi {user}"' },
  { title: '23. List Comprehension', code: 'sq = [x * x for x in range(4)]\nprint(sq)' },
  { title: '24. Filtered Comprehension', code: 'evens = [n for n in range(6) if n % 2 == 0]' },
  { title: '25. Sum and Max Builtins', code: 'vals = [4, 9, 2]\nprint(sum(vals), max(vals))' },
  { title: '26. Unique Set Filter', code: 'uniq = set([1, 2, 2, 3])\nprint(len(uniq))' },
  { title: '27. Try Except Guard', code: 'try:\n  n = int("abc")\nexcept ValueError:\n  n = 0' },
  { title: '28. Lambda Square', code: 'sq = lambda x: x * x\nprint(sq(5))' },
  { title: '29. Sorted Key Lambda', code: 'pts = [(1, 9), (2, 3)]\nprint(sorted(pts, key=lambda p: p[1]))' },
  { title: '30. Dict Comprehension', code: 'cubed = {n: n ** 3 for n in range(3)}' },
];

const javascriptRaw: RawLevel[] = [
  // Easy (01-10 • 30s)
  { title: '01. Console Log', code: 'console.log("Hello JS");' },
  { title: '02. Const Declaration', code: 'const lang = "JS";\nconsole.log(lang);' },
  { title: '03. Let Reassignment', code: 'let level = 1;\nlevel = 2;\nconsole.log(level);' },
  { title: '04. Basic Arithmetic', code: 'const total = 15 * 2 + 5;\nconsole.log(total);' },
  { title: '05. Boolean Toggle', code: 'let active = false;\nactive = !active;\nconsole.log(active);' },
  { title: '06. Strict Equality', code: 'const isFive = 5 === 5;\nconsole.log(isFive);' },
  { title: '07. Increment Operator', code: 'let streak = 0;\nstreak++;\nconsole.log(streak);' },
  { title: '08. Array Indexing', code: 'const langs = ["py", "js", "css"];\nconsole.log(langs[1]);' },
  { title: '09. Array Length Check', code: 'const ids = [101, 102, 103];\nconsole.log(ids.length);' },
  { title: '10. Modulo Remainder', code: 'const odd = 9 % 2 === 1;\nconsole.log(odd);' },

  // Moderate (11-20 • 25s)
  { title: '11. If Else Condition', code: 'const hp = 20;\nif (hp > 0) {\n  console.log("Alive");\n}' },
  { title: '12. For Loop Counter', code: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}' },
  { title: '13. Array Push Method', code: 'const list = [1, 2];\nlist.push(3);\nconsole.log(list);' },
  { title: '14. Template Literal', code: 'const user = "Dev";\nconsole.log(`Hi, ${user}!`);' },
  { title: '15. Ternary Operator', code: 'const wpm = 42;\nconst rank = wpm >= 40 ? "S" : "A";' },
  { title: '16. Object Literal', code: 'const player = { name: "Ria", pts: 50 };\nconsole.log(player.pts);' },
  { title: '17. Object Property Update', code: 'const cfg = { sound: true };\ncfg.sound = false;' },
  { title: '18. While Loop Countdown', code: 'let t = 3;\nwhile (t > 0) {\n  console.log(t);\n  t--;\n}' },
  { title: '19. Includes Check', code: 'const roles = ["dev", "mod"];\nconsole.log(roles.includes("dev"));' },
  { title: '20. String Split & Join', code: 'const parts = "a-b-c".split("-");\nconsole.log(parts.join("/"));' },

  // Hard (21-30 • 20s)
  { title: '21. Function Return', code: 'function sum(a, b) {\n  return a + b;\n}\nconsole.log(sum(4, 6));' },
  { title: '22. Arrow Function', code: 'const double = (n) => n * 2;\nconsole.log(double(7));' },
  { title: '23. Array Map Transform', code: 'const nums = [1, 2, 3];\nconst sq = nums.map((x) => x * x);' },
  { title: '24. Array Filter Odds', code: 'const arr = [1, 2, 3, 4];\nconst even = arr.filter((n) => n % 2 === 0);' },
  { title: '25. Object Destructuring', code: 'const user = { id: 7, tag: "pro" };\nconst { id, tag } = user;' },
  { title: '26. Array Destructuring', code: 'const pair = [10, 20];\nconst [first, second] = pair;' },
  { title: '27. Spread Array Merge', code: 'const a = [1, 2];\nconst b = [...a, 3, 4];' },
  { title: '28. Spread Object Clone', code: 'const base = { dark: false };\nconst next = { ...base, dark: true };' },
  { title: '29. DOM Query Selector', code: 'const btn = document.querySelector("#go");\nbtn.textContent = "Run";' },
  { title: '30. JSON Stringify & Parse', code: 'const raw = JSON.stringify({ ok: true });\nconst obj = JSON.parse(raw);' },
];

const htmlcssRaw: RawLevel[] = [
  // Easy (01-10 • 30s)
  { title: '01. Main Heading Tag', code: '<h1>Syntax Rush</h1>' },
  { title: '02. Paragraph Element', code: '<p>Practice code every day.</p>' },
  { title: '03. Anchor Hyperlink', code: '<a href="/arena">Start Arena</a>' },
  { title: '04. Action Button', code: '<button type="button">Submit</button>' },
  { title: '05. Unordered List', code: '<ul>\n  <li>Python</li>\n  <li>JS</li>\n</ul>' },
  { title: '06. Self-Closing Input', code: '<input type="text" placeholder="Name" />' },
  { title: '07. Container Div', code: '<div class="card">\n  <span>Ready</span>\n</div>' },
  { title: '08. Image with Alt', code: '<img src="logo.png" alt="Logo" />' },
  { title: '09. Semantic Section', code: '<section id="hud">\n  <h2>Stats</h2>\n</section>' },
  { title: '10. Label & Input Pair', code: '<label for="pin">PIN</label>\n<input id="pin" type="password" />' },

  // Moderate (11-20 • 25s)
  { title: '11. CSS Text Color', code: '.title {\n  color: #4f46e5;\n  font-weight: 700;\n}' },
  { title: '12. Box Padding & Margin', code: '.card {\n  padding: 16px;\n  margin: 12px;\n}' },
  { title: '13. Rounded Corners', code: '.btn {\n  border-radius: 12px;\n  padding: 8px 16px;\n}' },
  { title: '14. Centered Alignment', code: '.hero {\n  text-align: center;\n  margin: 0 auto;\n}' },
  { title: '15. Semantic Navbar', code: '<nav class="bar">\n  <a href="#map">Levels</a>\n</nav>' },
  { title: '16. Hover Pseudo-Class', code: '.btn:hover {\n  color: #059669;\n  cursor: pointer;\n}' },
  { title: '17. Focus Outline Ring', code: 'input:focus {\n  outline: 2px solid #0284c7;\n}' },
  { title: '18. Max Width Container', code: '.wrap {\n  max-width: 960px;\n  margin: 0 auto;\n}' },
  { title: '19. Border & Background', code: '.panel {\n  background: #e4ebf5;\n  border: 1px solid #cbd5e1;\n}' },
  { title: '20. Monospace Code Style', code: 'code {\n  font-family: monospace;\n  font-size: 14px;\n}' },

  // Hard (21-30 • 20s)
  { title: '21. Flexbox Centering', code: '.row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}' },
  { title: '22. Flex Space Between', code: '.header {\n  display: flex;\n  justify-content: space-between;\n}' },
  { title: '23. CSS Grid Columns', code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}' },
  { title: '24. Root CSS Variables', code: ':root {\n  --bg: #e4ebf5;\n  --accent: #4f46e5;\n}' },
  { title: '25. Neumorphic Box Shadow', code: '.raised {\n  box-shadow: -6px -6px 12px #fff, 6px 6px 12px #c2ccdc;\n}' },
  { title: '26. Inset Well Shadow', code: '.well {\n  box-shadow: inset 4px 4px 8px #c2ccdc;\n}' },
  { title: '27. Form Submit Markup', code: '<form class="gate">\n  <input required />\n  <button type="submit">Go</button>\n</form>' },
  { title: '28. Smooth Transition', code: '.key {\n  transition: transform 150ms ease;\n}' },
  { title: '29. Hover Scale Transform', code: '.key:hover {\n  transform: translateY(-2px);\n}' },
  { title: '30. Responsive Media Query', code: '@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}' },
];

export const CAMPAIGNS: Record<LanguageId, CampaignLevel[]> = {
  python: buildLevels(pythonRaw),
  javascript: buildLevels(javascriptRaw),
  htmlcss: buildLevels(htmlcssRaw),
};
