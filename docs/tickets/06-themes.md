# Ticket 6: Selectable themes

Depends on: Ticket 5
Covers: look and feel (optional extra)

## Deliverable
A "Theme" dropdown in the header with four themes: Paper (default), Night, Sage, Dusk. The choice is remembered in the browser.

## Work
- Test first: `parseTheme` accepts known themes and falls back to Paper for anything else.
- Themes only override CSS colour variables, selected by `data-theme` on `<html>`.
- Choice stored in `localStorage`; an inline script applies it before first paint to avoid a flash.
- No database change and no new npm packages.

## Done when
- Picking a theme changes the whole app and survives navigation and reload.
- Text and buttons stay readable in every theme. All tests, lint and build pass.
