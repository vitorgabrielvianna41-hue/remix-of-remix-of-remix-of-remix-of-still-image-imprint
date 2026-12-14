<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Implement the Marian funnel as opening → eight-step quiz → free card excerpt → presentation; only the presentation mounts the VSL and its single offer, unlocked by real currentTime relative to duration at the configured remaining-time threshold or the official ended event. Version presentation rules to invalidate obsolete persisted offer unlocks while preserving quiz answers and playback.
- Keep funnel answers and presentation progress in the React provider and tab-scoped sessionStorage; never place them in URLs, analytics or shared storage.
- Use only the authorized Wistia embed configured in src/config.ts; its official play, time-update and ended events feed the presentation controller, with currentTime read from the player. Load its scripts only when the presentation mounts and never send quiz answers to the player.
- Customize the Aurora player through official attributes and mounted control handles; keep custom progress driven only by currentTime/duration and real events, with fullscreen on the outer frame to preserve its overlays.
- Content routes own their metadata; the root keeps the Portuguese document shell and error boundaries.
- Quiz completion validates the current answer snapshot synchronously and persists the local result; navigate only after the provider commits completion, so deferred React updates cannot block or redirect the reveal.
- Keep quiz situation aliases in the question helpers mapped to existing card IDs, so extra choices do not expand the 49-card catalog.
- A theme change must align its situation cards, interlude, follow-up questions, gestures and result tips; keep card IDs stable to preserve saved selections.

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.
