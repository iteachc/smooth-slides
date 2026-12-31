# Skills

Four teaching skills for Codex, Claude Code or a compatible assistant. See the [quick start](../README.md#quick-start) for Codex and independent review with Gemini in Antigravity.

- `show-tell-teaching-page/` builds offline HTML lessons from topics, screenshots and PowerPoint.

- `chemistry-video-slides/`: build chemistry lessons to record a video over. Needs Python and Node.js 22 or later.

- `olympiad-deck-review/`: review and fix existing decks.
- `deck-builder/` (pilot): build a new class deck from a topic and grade. Its `scripts/` need
  `pip install python-pptx pymupdf pillow lxml`.

## Install in Claude Code

**Easiest:** install the plugin (see the main README):
`/plugin marketplace add iteachc/smooth-slides` then `/plugin install smooth-slides@smooth-slides`.

**By hand:**


1. Find (or create) a `skills` folder where Claude Code can see it:
   - **One project only:** `<your project>/.claude/skills/`
   - **Every project:** `~/.claude/skills/` (on Windows, `C:\Users\<you>\.claude\skills\`)
2. Copy all four skill folders together into it, so the file ends up at
   `.../skills/olympiad-deck-review/SKILL.md`.
3. Restart Claude Code.
4. Test it: ask "Which skills do you have?" or say "Use the olympiad-deck-review skill on `deck.pptx`."

Keep the folders together so the shared content checks remain available.
