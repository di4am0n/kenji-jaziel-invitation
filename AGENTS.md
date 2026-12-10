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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Single-page invitation: all event details live in `src/lib/invitation.ts` and section anchors come from its `sections` list — edit data there, not in markup, so the nav and content stay in sync.
- Guest actions (countdown, calendar links, RSVP message/links) are pure helpers in `src/lib/guest-tools.ts` with tests in `src/test/guest-tools.test.ts`; the lullaby is synthesized in-browser (`src/lib/lullaby.ts`) and only starts from a guest tap — no audio files, no autoplay.
- Godparent letters live at /letter/tito and /letter/tita (shared component in src/components/letter), separate from the invitation page and not linked from it; the PNG save uses html-to-image pre-rendered on load (src/lib/download.ts) so phone taps keep their user gesture.
- Venue maps and map-link buttons (Google Maps / Get directions / Waze) were removed at the user's request on 2026-11-20 — venue cards show name, address, time and a copy-address button only. Do not re-add a map unless asked; `src/lib/invitation.ts` still holds each venue's `lat`/`lng` and the key-free Google map URL helpers if one is ever wanted again.
- Invitation stationery effects are scoped to the invitation page and semantic global CSS tokens; keep letter styling independent so visual invitation updates cannot change downloadable letters.
- Attire swatches use the shared Button and Radix Popover for mouse, keyboard, and touch labels; preserve the compact background-free palette layout.
- CopyButton copies only its supplied text; the chapel passes its plain name and address, the reception its venue name only, keeping clipboard actions separate from navigation.
- VenueBlock renders independent ceremony and reception passes using the same event data and copy actions, so their visual treatments cannot diverge from guest details.
- The What section uses shared BookletPage articles and invitation-scoped booklet styles, with a vertical mobile fold and horizontal desktop spread, to preserve readable chapter layouts without affecting letters.
- Keep the opening date badge static, the When ticket as the sole countdown, and specific event times in the Where passes; this gives each section a distinct purpose without inventing program details.
