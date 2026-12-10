# Albatross executable and installer sources

These are the executable-hook, UI-label, script and installer sources for the
v1.0.3 release. The executable and artwork still match v1.0.2. Original game
files are not included. The patch requires the exact 2010-07-23 Japanese DVD
retail files.

v1.0.3 shortens both overlong choices, checks all 30 against the
480px native text slot, and projects 29 prose edits into the script and local
reader. Script control bytes, branches, and voice indices are unchanged.
There was no in-game check for v1.0.3.

`install_patch.py` is standalone and accompanies `patch.json`, `patch.dat.gz`
and the licensed font in the release ZIP. The other sources are an engineering
snapshot: their default paths refer to the local MAO workspace, including the
hash-verified original executable and intermediate converter output. They are
not a standalone game build or a replacement for the installer.

The executable changes lock horizontal IBM Plex Mono, load the bundled font
privately through the Unicode executable-directory path, use unsigned CP1252
decoding, wrap at word boundaries while preserving hard breaks, reflow the
three text sizes (14/18/20 px) in a 720×530 story area, and expand the glyph pool to 8,192
with constructor-specific stable registration. Font/direction controls are
inert. Japanese ruby annotations are absent from the English text, so ruby
display controls have no English annotations to show. Script voice/control
bytecode is preserved.

Slow maps the persisted preference index 3 to a four-tick glyph interval;
Normal remains two ticks and Instant remains zero. Saved selections and
authored per-glyph timing controls retain their native behavior.

The story formatter treats the English archive as single-byte regardless of
the Windows system code page and uses an 8,192-byte temporary buffer. This
prevents CP1252 punctuation from being consumed as Shift-JIS and accommodates
the longest translated records without changing other engine string paths.
v1.0.1 also enlarges the outer story destination and both text-rebuild frames
to 8,192 bytes, including relocated caller arguments and matching cleanup.
The three legitimate records above 1,023 bytes previously overwrote the caller's
return address. All three native paths reproduce the old corruption and pass
the corrected copy/argument/stack-cleanup regressions.

All 30 choice captions retain the source `<01>` layout prefix. Both native
question and answer parsers now select existing `sel_q01`/`sel_a01` artwork,
rather than the missing default 00 artwork. Reader text remains unchanged.

v1.0.2 adds page-by-page stack probes before all four enlarged allocations.
The earlier SUB instructions could jump over Windows' stack guard page and
fault on the next stack access. Jump trampolines in the unused tail of the
existing RX section touch each page before moving ESP; they preserve registers,
stack contents and the original SUB flags, without adding API imports.
The enlarged buffers, translation archives and save format are unchanged.

## v1.0.2 verification scope

- 54 tests pass: 23 x86/layout, 14 installer, 3 script-control,
  4 source-bound UI-label/scope, 4 choice, 3 caller-buffer and 3 stack-probe tests.
- Stack-probe tests execute the patched x86 with modeled one-page stack growth.
  The old allocations fail at all four sites; the fix passes at seven stack
  offsets per site. Register/flag/memory equivalence and nested copies of up to
  8,191 bytes pass. This model is not a native Windows XP reproduction.
- Stop Voice correctly shows On (left) / Off (right), matching あり / なし.
  Only its six normal/hover/selected sprite payloads changed; native positions,
  callbacks and every other archive entry are unchanged. The installer accepts
  the initial v1.0.0 UI archive only with its verified original-file backup.
- 13,098 native text calls audited in linear bytecode order; 12,347 modeled
  page groups across the new three sizes, maximum candidate 2,742 glyphs and zero
  modeled fit failures. Native auto-clear-and-retry is modeled; this is not
  a path-sensitive VM playthrough.
- Opening-scene Wine checks, English settings/save/load, bundled-only font
  loading, and the reported truncation regression verified in the game window.
- Native Windows, full-game playthrough and every voice's audible timing are
  not verified. A standalone Mac app is not included.
- The v1.0.1 and readability changes have native-code regression proof, not a new live
  game check. Enlarging an already-filled page can still clip accumulated text;
  select the desired size before continuing rather than resizing a dense page.

v1.0.2 is being released without a new live-game test, as authorized by the
project lead. The prior Wine checks do not prove
the reported Windows XP failure is resolved; reporter verification is still needed.

Published v1.0.2 release archive SHA-256:
`799f702b0794e647eaab05b6dcdf96e7ef19a1dd1f781fb018db4c3802d6a51d`

Patched executable SHA-256:
`ad0fededb7f90559977d30f8d16e1f7e216b3ae20e8f326a6d846ddae323504e`
