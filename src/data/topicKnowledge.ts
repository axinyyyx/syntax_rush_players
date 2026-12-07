import type { LanguageId, TopicKnowledgeEntry } from '../types/game';

export const TOPIC_KNOWLEDGE: Record<LanguageId, TopicKnowledgeEntry[]> = {
  python: [
    {
      concept: 'Standard Output with print()',
      syntaxRule: 'Wrap string text in matching single or double quotes inside print(...).',
      targetPattern: 'print("text")',
    },
    {
      concept: 'Variable Assignment',
      syntaxRule: 'Python binds a variable name to a value using = without a type keyword.',
      targetPattern: 'name = "value"',
    },
    {
      concept: 'Arithmetic Addition',
      syntaxRule: 'Assign integer literals to variables, then evaluate expressions inside print().',
      targetPattern: 'a + b',
    },
    {
      concept: 'Integer Type Casting',
      syntaxRule: 'int("21") converts a numeric string into an integer so math operations work.',
      targetPattern: 'int("digits")',
    },
    {
      concept: 'Floating-Point Casting',
      syntaxRule: 'float() parses decimal strings into floating-point numbers for fractional math.',
      targetPattern: 'float("19.5")',
    },
    {
      concept: 'Booleans & String Conversion',
      syntaxRule: 'Python booleans are capitalized: True and False. Use str() to cast to text.',
      targetPattern: 'True / str(val)',
    },
    {
      concept: 'Modulo Operator (%)',
      syntaxRule: 'The % operator returns the remainder after integer division.',
      targetPattern: 'dividend % divisor',
    },
    {
      concept: 'Exponentiation (**)',
      syntaxRule: 'Use double asterisks ** to raise a base number to a power.',
      targetPattern: 'base ** exponent',
    },
    {
      concept: 'List Creation & Indexing',
      syntaxRule: 'Square brackets [] define a list; index 0 reads the very first item.',
      targetPattern: 'nums = [a, b]; nums[0]',
    },
    {
      concept: 'Measuring Length with len()',
      syntaxRule: 'len(collection) returns the integer count of elements inside a list or string.',
      targetPattern: 'len(items)',
    },
    {
      concept: 'Conditional if / else',
      syntaxRule: 'End if and else headers with a colon : and indent body lines by 2 spaces.',
      targetPattern: 'if cond:\n  ...\nelse:\n  ...',
    },
    {
      concept: 'Multi-Branch elif',
      syntaxRule: 'elif checks a secondary condition only when the preceding if was False.',
      targetPattern: 'elif cond:',
    },
    {
      concept: 'Counted Loops with range()',
      syntaxRule: 'range(3) yields 0, 1, 2 in sequence without creating a full list upfront.',
      targetPattern: 'for i in range(n):',
    },
    {
      concept: 'While Loop & Decrement',
      syntaxRule: 'A while loop repeats as long as its condition stays True; update the counter to avoid infinite loops.',
      targetPattern: 'while cond:\n  n -= 1',
    },
    {
      concept: 'Mutating Lists with .append()',
      syntaxRule: '.append(item) adds a single element to the end of an existing list in place.',
      targetPattern: 'list.append(val)',
    },
    {
      concept: 'String Case Methods',
      syntaxRule: '.upper() returns an uppercase copy of a string without modifying the original.',
      targetPattern: 'str.upper()',
    },
    {
      concept: 'List Slicing [start:end]',
      syntaxRule: 'Slicing extracts elements from start up to (but excluding) end.',
      targetPattern: 'arr[start:end]',
    },
    {
      concept: 'Prefix String Slicing',
      syntaxRule: 'Omitting the start index ([:3]) slices from index 0 up to index 3.',
      targetPattern: 'word[:n]',
    },
    {
      concept: 'Dictionary Key-Value Lookup',
      syntaxRule: 'Curly braces {} store key: value pairs; access values with dict["key"].',
      targetPattern: 'dict["key"]',
    },
    {
      concept: 'Adding Dictionary Keys',
      syntaxRule: 'Assigning to dict["new_key"] inserts or updates that entry immediately.',
      targetPattern: 'stats["mp"] = 40',
    },
    {
      concept: 'Function Definition & Return',
      syntaxRule: 'Use def name(params): and return to send a computed value back to the caller.',
      targetPattern: 'def fn(a, b):\n  return a + b',
    },
    {
      concept: 'Default Arguments & f-Strings',
      syntaxRule: 'Assign default parameter values with = and interpolate variables via f"...{var}".',
      targetPattern: 'def fn(x="default"):\n  return f"{x}"',
    },
    {
      concept: 'List Comprehension',
      syntaxRule: 'Build a transformed list in one line using [expr for var in iterable].',
      targetPattern: '[x * x for x in seq]',
    },
    {
      concept: 'Conditional Comprehension',
      syntaxRule: 'Append an if clause at the end of a comprehension to filter items.',
      targetPattern: '[n for n in seq if cond]',
    },
    {
      concept: 'Aggregate Built-ins: sum & max',
      syntaxRule: 'sum() totals numeric iterables and max() finds the highest element.',
      targetPattern: 'sum(vals), max(vals)',
    },
    {
      concept: 'Deduplication with set()',
      syntaxRule: 'Passing a list into set() removes duplicate values automatically.',
      targetPattern: 'set(iterable)',
    },
    {
      concept: 'Exception Handling (try / except)',
      syntaxRule: 'Wrap risky parsing in try: and catch specific exceptions like ValueError in except:',
      targetPattern: 'try:\n  ...\nexcept ValueError:',
    },
    {
      concept: 'Anonymous Lambda Functions',
      syntaxRule: 'lambda params: expression creates a compact single-expression function.',
      targetPattern: 'lambda x: x * x',
    },
    {
      concept: 'Custom Sorting with key=lambda',
      syntaxRule: 'Pass key=lambda p: p[1] to sorted() to sort tuples by their second item.',
      targetPattern: 'sorted(items, key=lambda p: p[1])',
    },
    {
      concept: 'Dictionary Comprehension',
      syntaxRule: 'Use {k: v for var in iterable} to construct key-value mappings concisely.',
      targetPattern: '{n: n ** 3 for n in range(3)}',
    },
  ],
  javascript: [
    {
      concept: 'Console Logging',
      syntaxRule: 'console.log(...) prints values to DevTools; terminate statements cleanly with ;.',
      targetPattern: 'console.log("text");',
    },
    {
      concept: 'Block-Scoped Constants (const)',
      syntaxRule: 'Use const for bindings whose reference should not be reassigned.',
      targetPattern: 'const name = "val";',
    },
    {
      concept: 'Mutable Variables (let)',
      syntaxRule: 'Use let when a variable value needs to be updated later in the block.',
      targetPattern: 'let x = 1; x = 2;',
    },
    {
      concept: 'Arithmetic Precedence',
      syntaxRule: 'Multiplication * evaluates before addition + just like standard algebra.',
      targetPattern: 'a * b + c',
    },
    {
      concept: 'Boolean Negation (!)',
      syntaxRule: 'The logical NOT operator ! flips false to true and true to false.',
      targetPattern: 'flag = !flag;',
    },
    {
      concept: 'Strict Equality (===)',
      syntaxRule: 'Always prefer === over == to compare both value and type without coercion.',
      targetPattern: 'a === b',
    },
    {
      concept: 'Postfix Increment (++)',
      syntaxRule: 'streak++ increases a numeric let variable by 1 in place.',
      targetPattern: 'counter++;',
    },
    {
      concept: 'Zero-Based Array Indexing',
      syntaxRule: 'Arrays use 0-based bracket indexing: index 1 fetches the second item.',
      targetPattern: 'arr[1]',
    },
    {
      concept: 'Array .length Property',
      syntaxRule: 'Unlike Python len(), JS arrays expose .length as a property without parentheses.',
      targetPattern: 'arr.length',
    },
    {
      concept: 'Modulo & Parity Check',
      syntaxRule: 'Combine % 2 === 1 to test whether an integer is odd.',
      targetPattern: 'n % 2 === 1',
    },
    {
      concept: 'Conditional if Block',
      syntaxRule: 'Wrap the condition in parentheses () and statements inside curly braces {}.',
      targetPattern: 'if (cond) {\n  ...\n}',
    },
    {
      concept: 'Standard for Loop',
      syntaxRule: 'Specify initializer, condition, and increment inside for (init; cond; step).',
      targetPattern: 'for (let i = 0; i < n; i++)',
    },
    {
      concept: 'Appending with .push()',
      syntaxRule: '.push(item) appends one or more elements to the end of an array.',
      targetPattern: 'arr.push(val);',
    },
    {
      concept: 'Template Literals (`${}`)',
      syntaxRule: 'Use backticks ` ` and ${expr} to embed variables cleanly inside strings.',
      targetPattern: '`Hi, ${user}!`',
    },
    {
      concept: 'Ternary Conditional (?:)',
      syntaxRule: 'cond ? valIfTrue : valIfFalse returns one of two expressions inline.',
      targetPattern: 'cond ? "S" : "A"',
    },
    {
      concept: 'Object Literals & Dot Access',
      syntaxRule: 'Objects store key: value properties inside {}; read properties with dot notation.',
      targetPattern: '{ key: val }; obj.key',
    },
    {
      concept: 'Mutating Object Properties',
      syntaxRule: 'Even on a const object, individual properties can be reassigned with =.',
      targetPattern: 'obj.prop = value;',
    },
    {
      concept: 'While Loop Countdown',
      syntaxRule: 'while (cond) repeats while cond is truthy; decrement t-- on each pass.',
      targetPattern: 'while (t > 0) { ... t--; }',
    },
    {
      concept: 'Membership Check (.includes)',
      syntaxRule: 'array.includes(target) returns true if the array contains an exact match.',
      targetPattern: 'arr.includes("dev")',
    },
    {
      concept: 'String Split & Array Join',
      syntaxRule: '.split(sep) breaks a string into an array; .join(sep) stitches it back together.',
      targetPattern: 'str.split("-").join("/")',
    },
    {
      concept: 'Function Declaration',
      syntaxRule: 'Declare reusable functions with function name(params) { return ...; }.',
      targetPattern: 'function fn(a, b) { return a + b; }',
    },
    {
      concept: 'Arrow Functions (=>)',
      syntaxRule: 'Single-expression arrow functions implicitly return the value after =>.',
      targetPattern: 'const fn = (n) => n * 2;',
    },
    {
      concept: 'Array .map() Transform',
      syntaxRule: '.map() creates a new array by applying a callback to every element.',
      targetPattern: 'nums.map((x) => x * x)',
    },
    {
      concept: 'Array .filter() Predicate',
      syntaxRule: '.filter() returns a new array keeping only elements where the callback returns true.',
      targetPattern: 'arr.filter((n) => n % 2 === 0)',
    },
    {
      concept: 'Object Destructuring',
      syntaxRule: 'Extract named properties into local variables using const { a, b } = obj.',
      targetPattern: 'const { id, tag } = user;',
    },
    {
      concept: 'Array Destructuring',
      syntaxRule: 'Unpack positional items from an array using const [first, second] = arr.',
      targetPattern: 'const [a, b] = pair;',
    },
    {
      concept: 'Spread Operator in Arrays (...)',
      syntaxRule: '...arr expands existing array elements into a brand new array literal.',
      targetPattern: '[...a, 3, 4]',
    },
    {
      concept: 'Immutable Object Clone (...)',
      syntaxRule: 'Spread { ...base, prop: val } to copy properties and override specific keys.',
      targetPattern: '{ ...base, dark: true }',
    },
    {
      concept: 'DOM Selection & Text Update',
      syntaxRule: 'document.querySelector("#id") locates an element; .textContent safely sets text.',
      targetPattern: 'document.querySelector("#id")',
    },
    {
      concept: 'JSON Serialization & Parsing',
      syntaxRule: 'JSON.stringify() converts objects to JSON text; JSON.parse() restores them.',
      targetPattern: 'JSON.stringify(obj) / JSON.parse(str)',
    },
  ],
  htmlcss: [
    {
      concept: 'Primary Heading (<h1>)',
      syntaxRule: 'HTML elements use opening <tag> and closing </tag> pairs; <h1> is the page title.',
      targetPattern: '<h1>Title</h1>',
    },
    {
      concept: 'Paragraph Text (<p>)',
      syntaxRule: 'Wrap prose blocks in <p>...</p> for semantic document structure.',
      targetPattern: '<p>Text</p>',
    },
    {
      concept: 'Anchor Link (<a href>)',
      syntaxRule: 'The href attribute specifies the destination URL or route on an <a> tag.',
      targetPattern: '<a href="/path">Label</a>',
    },
    {
      concept: 'Interactive Button (<button>)',
      syntaxRule: 'Always specify type="button" for non-submitting UI actions.',
      targetPattern: '<button type="button">Label</button>',
    },
    {
      concept: 'Unordered List (<ul> & <li>)',
      syntaxRule: 'Nest <li> list items directly inside a <ul> parent container.',
      targetPattern: '<ul><li>Item</li></ul>',
    },
    {
      concept: 'Self-Closing Form Input',
      syntaxRule: 'Void elements like <input /> do not wrap inner content and use attributes like placeholder.',
      targetPattern: '<input type="text" placeholder="..." />',
    },
    {
      concept: 'Generic Box Container (<div>)',
      syntaxRule: 'Use class="..." on <div> to group elements for layout and styling.',
      targetPattern: '<div class="card">...</div>',
    },
    {
      concept: 'Image Accessibility (alt)',
      syntaxRule: 'Every <img> requires a src path and descriptive alt text for screen readers.',
      targetPattern: '<img src="..." alt="..." />',
    },
    {
      concept: 'Semantic Section Landmark',
      syntaxRule: 'Use <section id="..."> with a heading tag to organize distinct page regions.',
      targetPattern: '<section id="hud">...</section>',
    },
    {
      concept: 'Accessible Label Binding',
      syntaxRule: 'Match the label for="..." attribute with the input id="..." for click focus.',
      targetPattern: '<label for="id">...</label><input id="id" />',
    },
    {
      concept: 'CSS Class Selector & Color',
      syntaxRule: 'Prefix class selectors with a dot (.) and end every property declaration with ;.',
      targetPattern: '.title { color: #hex; }',
    },
    {
      concept: 'Box Model: Padding vs Margin',
      syntaxRule: 'padding adds space inside the border; margin adds space outside the element.',
      targetPattern: 'padding: 16px; margin: 12px;',
    },
    {
      concept: 'Rounded Pill/Card Corners',
      syntaxRule: 'border-radius rounds corners; two-value padding sets vertical then horizontal space.',
      targetPattern: 'border-radius: 12px;',
    },
    {
      concept: 'Text & Block Centering',
      syntaxRule: 'text-align: center centers inline text; margin: 0 auto centers fixed-width blocks.',
      targetPattern: 'text-align: center; margin: 0 auto;',
    },
    {
      concept: 'Semantic Navigation (<nav>)',
      syntaxRule: 'Wrap primary navigation links inside a <nav> landmark element.',
      targetPattern: '<nav class="bar"><a href="#...">...</a></nav>',
    },
    {
      concept: 'Interactive :hover State',
      syntaxRule: 'Append :hover to a selector to style pointer hover feedback and cursor.',
      targetPattern: '.btn:hover { color: #hex; }',
    },
    {
      concept: 'Keyboard :focus Ring',
      syntaxRule: 'Define visible :focus outlines so keyboard users always see the active input.',
      targetPattern: 'input:focus { outline: 2px solid #hex; }',
    },
    {
      concept: 'Responsive Max-Width Wrapper',
      syntaxRule: 'Combining max-width with margin: 0 auto keeps content centered on wide screens.',
      targetPattern: 'max-width: 960px; margin: 0 auto;',
    },
    {
      concept: 'Surface Background & Border',
      syntaxRule: 'Shorthand border accepts width, style (solid), and color in one declaration.',
      targetPattern: 'border: 1px solid #hex;',
    },
    {
      concept: 'Code Typography Styling',
      syntaxRule: 'Pair font-family: monospace with explicit font-size for crisp code blocks.',
      targetPattern: 'font-family: monospace; font-size: 14px;',
    },
    {
      concept: 'Flexbox Row Alignment',
      syntaxRule: 'display: flex enables flex layout; align-items: center aligns items vertically; gap spaces children.',
      targetPattern: 'display: flex; align-items: center; gap: 12px;',
    },
    {
      concept: 'Flexbox Space-Between Header',
      syntaxRule: 'justify-content: space-between pushes first and last flex items to opposite edges.',
      targetPattern: 'justify-content: space-between;',
    },
    {
      concept: 'CSS Grid Equal Columns',
      syntaxRule: 'repeat(3, 1fr) splits available container width into three equal fractional tracks.',
      targetPattern: 'grid-template-columns: repeat(3, 1fr);',
    },
    {
      concept: 'CSS Custom Properties (:root)',
      syntaxRule: 'Define reusable theme variables prefixed with -- inside :root { ... }.',
      targetPattern: ':root { --accent: #4f46e5; }',
    },
    {
      concept: 'Neumorphic Dual Drop Shadow',
      syntaxRule: 'Comma-separate a negative light shadow and positive dark shadow for raised Soft UI.',
      targetPattern: 'box-shadow: -6px -6px 12px #fff, 6px 6px 12px #c2ccdc;',
    },
    {
      concept: 'Neumorphic Inset Shadow',
      syntaxRule: 'Prepend inset to box-shadow to carve a recessed input or arena well.',
      targetPattern: 'box-shadow: inset 4px 4px 8px #c2ccdc;',
    },
    {
      concept: 'HTML Form Structure',
      syntaxRule: 'Group validated inputs (required) and a type="submit" button inside <form>.',
      targetPattern: '<form><input required /><button type="submit">Go</button></form>',
    },
    {
      concept: 'CSS Property Transition',
      syntaxRule: 'transition animates property changes smoothly over a duration and timing function.',
      targetPattern: 'transition: transform 150ms ease;',
    },
    {
      concept: 'GPU Transform Lift',
      syntaxRule: 'translateY(-2px) lifts an element smoothly on hover without triggering layout reflow.',
      targetPattern: 'transform: translateY(-2px);',
    },
    {
      concept: 'Responsive Breakpoint (@media)',
      syntaxRule: '@media (max-width: 768px) applies mobile overrides such as collapsing grids to 1fr.',
      targetPattern: '@media (max-width: 768px) { ... }',
    },
  ],
};
