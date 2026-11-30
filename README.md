# AI Disclosure Label

**A clear, honest AI-use label for your game — like a nutrition label, but for AI.**

Answer a few questions, get a small badge for your website with a grade from **A** (human-made) to **E** (AI-generated). Players click it to see exactly where and how AI was used: art, code, writing, music, and more.

![The label on a game's website: a badge in the corner opens a breakdown by area](docs/demo.gif)

**[→ Open the generator](https://rustroadsstudio-coder.github.io/ai-disclosure-label/)** — free, no account, runs entirely in your browser. Nothing is uploaded.

---

## Why

Players increasingly want to know whether a game uses generative AI, and "uses AI: yes/no" says very little. Spellchecking dialogue and generating every sprite are not the same thing. This label lets developers be specific and honest:

- **One letter at a glance**, A to E.
- **A breakdown by area** (13 areas, each optionally split into parts), with notes and tools.
- **Weights by genre**: story matters more in a visual novel, systems and code in a strategy game.
- **Rules that prevent hiding heavy AI use** in an important area behind many minor human-made ones.

It is a self-declaration tool, not a certification. Its value comes from being transparent about the method, so anyone can check how a grade was reached.

## Quick start

1. Open the **[generator](https://rustroadsstudio-coder.github.io/ai-disclosure-label/)** (or download `index.html` and open it locally).
2. Describe your game and pick its genre.
3. Rate each area from A to E. Break an area into parts if one letter isn't enough.
4. Copy the generated block and paste it into your site — footer, press kit or about page.

That's it. The block is self-contained: no external server, no tracking, no dependencies.

## Installation options

### 1. One block (simplest)

The generator gives you a single block of HTML with your data and the component included. Paste it where the label should appear. Works on any site that accepts custom HTML: hand-made sites, WordPress (Custom HTML block), Squarespace/Wix (code block), GitHub Pages, Hugo, Jekyll, itch.io web builds…

### 2. Separate files (several pages)

Host your data as a JSON file and load the component once:

```html
<script src="https://cdn.jsdelivr.net/gh/rustroadsstudio-coder/ai-disclosure-label@v0.3/ai-disclosure-label.js" defer></script>

<ai-disclosure-label src="/ai-disclosure.json"></ai-disclosure-label>
```

You can also download `ai-disclosure-label.js` and serve it yourself. The JSON must be on the same domain as your pages (or served with CORS).

### 3. Plain text (store pages)

Steam, itch.io and console stores don't allow custom HTML. The generator also produces a plain-text summary you can paste into a store page or use to fill in Steam's AI content disclosure.

### Floating in a corner

```html
<div style="position:fixed; right:12px; bottom:12px; z-index:30">
  <!-- paste the block here -->
</div>
```

With `placement="auto"` the card opens below the badge when there's room and above it otherwise, so the badge never moves.

## Attributes

| Attribute   | Values                          | What it does |
|-------------|---------------------------------|--------------|
| `variant`   | `compact` · `full` · `minimal`  | Badge that opens on click · card always open · just the letter |
| `placement` | `auto` · `above` · `below`      | Where the card opens |
| `theme`     | `neutral` · `classic` · `mono`  | Color scale (blue · green-to-red · grey) |
| `mode`      | `auto` · `light` · `dark`       | Follow the visitor's system, or force one |
| `src`       | URL of a `.json` file           | Load the data from a file |

Fine-tune with CSS custom properties `--aidl-font`, `--aidl-radius`, `--aidl-max-width`, or style `ai-disclosure-label::part(badge)` and `::part(card)`. The component renders in a shadow root, so your site's CSS won't break it.

## How the grade is calculated

Each area gets a level, **A = 0 … E = 4**:

| Grade | Meaning |
|-------|---------|
| **A** · Human-made | No AI, or only trivial uses (spellcheck, autocomplete). |
| **B** · AI-assisted | AI suggests or corrects; people create and decide. |
| **C** · Collaboration | AI generates parts or drafts; a person rewrites and validates everything. |
| **D** · AI-generated, supervised | AI generates most of it; a person reviews and fixes it. |
| **E** · AI-generated | AI generates almost everything; minimal or no human review. |

and a weight: **core ×3**, **secondary ×2**, **support ×1**. The overall score is the weighted average

```
S = Σ(level × weight) / Σ weight
```

rounded to the nearest letter (< 0.5 → A, < 1.5 → B, < 2.5 → C, < 3.5 → D, otherwise E). Areas marked N/A don't count.

**Floor rule.** The overall grade can be at most one letter better than the worst *core* area. If your story is core and rated D, the label can't show better than C.

**Parts.** If you rate the parts of an area (for code: gameplay, engine, networking, optimization), the area's letter is their average, but never more than one letter better than its worst part. The parts are shown on the card.

**Genre weights.** Choosing a genre sets suggested weights. You can change any of them; the card then says *custom weights* instead of *genre weights*, so players can see it.

**Indicators** (live generative AI, conversational AI characters, recreated real voices or faces, training on player data, an accountable human team) don't change the grade; they're shown on the card.

### Areas

2D art · 3D art · Animation & VFX · Game design & systems · Level & world design · Story & text · Music · Sound effects · Voice acting · Code · Testing & QA · Localization · Marketing & store

### Genres

Other/general · Action & platformer · Shooter · RPG · Adventure & narrative · Visual novel · Strategy & simulation · Puzzle · Horror · Rhythm & music · Sports & racing · Casual & mobile · Card & board · Sandbox & survival

The exact weights are in `GENRES` at the top of [`ai-disclosure-label.js`](ai-disclosure-label.js). They're a starting point and open to discussion.

## Data format

The label reads a JSON object. A real example: [`examples/rustroads.json`](examples/rustroads.json).

```json
{
  "version": "0.3",
  "scope": "game",
  "title": "My Game",
  "genre": "strategy",
  "updated": "2026-11-30",
  "publisher": { "name": "My Studio" },
  "policy_url": "https://example.com/ai",
  "categories": {
    "art2d": { "level": 1, "weight": 2, "subs": { "concept": 2, "sprites": 0 } },
    "code":  { "level": 2, "weight": 3, "note": "Networking drafted with AI, reviewed by hand", "tools": ["…"] },
    "music": null
  },
  "flags": { "live_generation": false, "human_accountable": true },
  "grade": "B",
  "display": { "theme": "neutral", "mode": "auto", "variant": "compact", "placement": "auto" }
}
```

- `level`: 0–4 (A–E). With `subs`, it's recalculated from the parts.
- `null` means the area doesn't exist in the game (N/A).
- `grade` is informational; the component always recalculates it and warns in the console if it doesn't match.

## Privacy

The generator and the label run entirely in the browser. No analytics, no cookies, no network requests (except fetching your own JSON when you use `src`). Your answers are kept in your browser's local storage until you click *Start over*; use *Save progress* to keep them as a file.

## Contributing

Issues and pull requests are welcome, especially:

- Feedback on the **grading method**, the **genre weights** and the **areas/parts**.
- **Translations** of the label (all text lives in `TEXT` in the component).
- Reports of **sites or engines** where embedding doesn't work.

The component code lives in two places: inside `index.html` (so the generator is a single file) and as `ai-disclosure-label.js`. Keep them identical when changing it.

## Limitations

This is a self-declared label. It doesn't verify anything and it isn't legal advice: check the rules that apply to you (store policies, the EU AI Act's transparency obligations, etc.). It's designed to make honest disclosure easy and comparable, and to make the method visible so it can be discussed and improved.

## License

**Free to use, not for resale.** [MIT with the Commons Clause](LICENSE) © 2026 Rustroads Studio.

- ✅ Use the label on any website, **including the site or store page of a commercial game**.
- ✅ Copy, modify and share the code, and translate or adapt the label, keeping the license notice.
- ❌ Sell the tool itself, or offer a paid product or service whose value comes mainly from it (for example, a paid "AI label generator" or a paid hosted version).

Because of that last restriction, this is *source-available* rather than open source in the OSI sense. If you have a use case that the license doesn't cover, open an issue.

 Made by the developer of [Rustroads](https://rustroads.io), which uses it on its main menu.
