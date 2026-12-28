# KitchenTable — rehearse the money talk before it happens

KitchenTable is an **open agentic website** (Worldwide Agentic Web MVP Profile 0.3) for
practising hard money conversations in families: saying no to a brother's loan, telling
a partner about a hidden debt, cutting the money you send home, asking a cousin to repay,
sharing a parent's care costs with a sibling.

**Live:** https://tekun.github.io/kitchentable/ · peer site FairShare:
https://tekun.github.io/fairshare/ · network URL
`https://tekun.github.io/kitchentable/kitchen_table` · source: https://github.com/tekun/kitchentable

A four-agent network runs **in the visitor's browser** on the visitor's own AI key:

| Agent | Job | Grounded on |
| --- | --- | --- |
| `table_host` (front, facilitator) | picks scenario and level, runs the session, hands off | `website_get_practice_state`, `website_open_scenario`, `website_end_practice`, `website_save_repair_note` |
| `family_persona` | role-plays Marcus, Jordan, Mama Rosa, Dani or Lena at gentle / realistic / tough | `website_get_scenario` (persona brief + level behaviour) |
| `coach` | scores the practice on the Four Sentences, Cool Ninety, Repair Note | `website_score_practice` (deterministic checks; exact quotes; 0–100) |
| `safety_guard` | stops the session on crisis language, gives help lines | `website_check_safety` (deterministic regex gate) |
| **FairShare** (peer site, its own manifest and network) | splits a shared family cost by income / equally / by weights | its bridge-shared `split_costs` read |

Safety does not depend on a model: the page checks every chat message **before** it is
sent; a message that trips the check is never forwarded to any agent or provider, the practice pauses
and help lines open. KitchenTable is practice, not therapy, crisis care, or financial advice.

## Spec conformance at a glance

| Spec item | Where |
| --- | --- |
| Resolved Neuro SAN network (HOCON source + JSON) | `kitchen_table.hocon` → `kitchen_table.network.json` |
| Manifest: name, front_man, hocon, router, peer policy | `agent-manifest.json` |
| Peer link map | `links.json` |
| Discovery metadata | `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`, `agent-mcp.json` |
| Browser runtime | `runtime/` (agentify-website copy of nsDeploy, unchanged) |
| Site actions with schemas and effects | `site-actions.js` (read / write / irreversible) |
| User confirmation before an irreversible write | `site.js` dialog for `save_repair_note` |
| Consent before contacting another origin | runtime consent card (only when FairShare is on another origin; see *Hosting note*) + KitchenTable's own consent pop-up |
| BYOK, key only in the browser, only to the router | runtime settings panel; `js/session-keys.js` keeps it in **sessionStorage only** |
| Peer network fetched from its own site, runs in caller's browser | `https://tekun.github.io/fairshare/fairshare_splitter` (FairShare) |
| Bridge for callers | `bridge/action-bridge.html` (KitchenTable shares no actions) |
| Limits | runtime: 4 partner calls / 24 agent calls / 90 s per message, depth 5, `max_steps` 12 |

## Run locally

This repository is the site folder itself (`src/kitchentable` in the working tree; FairShare
is https://github.com/tekun/fairshare). `vendor/agentify-website/scripts/` is the
agentify-website skill from https://github.com/cognizant-ai-labs/agentic-web
(`skills/agentify-website/scripts/`). From the folder that holds `src/` and `vendor/` (Node 22+):

```shell
node vendor/agentify-website/scripts/serve_site.mjs src/kitchentable --port 8090 --open-as 127.0.0.1
node vendor/agentify-website/scripts/serve_site.mjs src/fairshare   --port 8091 --open-as localhost
```

Open http://127.0.0.1:8090/. The network points at the hosted FairShare
(`https://tekun.github.io/fairshare/fairshare_splitter`), so locally that is a second
origin and the runtime shows the consent card before contacting it.
`python -m http.server 8090` (run inside `src/kitchentable`) also serves the page, but
sends no CORS header, so FairShare cannot be called by other sites that way.

Without a key: pick a scenario → **Rehearse offline**. Scripted replies, the live Four
Sentences checklist, the coach's scorecard and Repair Notes all work with no AI call.

With a key: open **⚙ AI model settings** in the assistant, paste a key for an
OpenAI-compatible provider that allows browser CORS (Otari, OpenRouter, OpenAI…), and
start talking. The key is kept for this tab only and goes only to that provider. Close
the tab to forget it.

## Build and test

```shell
node vendor/agentify-website/scripts/build_network.mjs src/kitchentable/kitchen_table.hocon --manifest src/kitchentable/agent-manifest.json --check
node --test "src/kitchentable/tests/*.test.mjs"
node vendor/agentify-website/scripts/check_partner.mjs https://tekun.github.io/fairshare/fairshare_splitter --origin https://tekun.github.io
```

## Linked site: FairShare

- Network URL: `https://tekun.github.io/fairshare/fairshare_splitter` (in `tools` and
  `link_labels`; its origin `https://tekun.github.io` is in `allowed_peers`). The agent
  sees it as the tool `fairshare_fairshare_splitter`.
- Hosting note: both sites are GitHub Pages project sites, so they share the origin
  `https://tekun.github.io` (different paths, separate manifests and networks). The spec
  allows this (§3.4: conformance does not require a cross-origin deployment). The runtime
  treats a same-origin peer as inside the page's trust boundary, so **on the hosted pages
  it does not show the consent card**; the call still goes through `allowed_peers` and
  FairShare's bridge. To see the card, serve KitchenTable locally (above): the peer is
  then another origin.
- The consent card names FairShare, its host and the first 140 characters of the
  request. **Always allow** skips the card for that host until the page reloads.
- Requests carry only a cost and labelled incomes ("Person A", "Person B"); the
  facilitator is told never to include names. The runtime does not filter it, so the
  visitor checks it on the card.
- FairShare's network runs in this browser on the visitor's key, with only the
  `split_costs` read its bridge shares. No private context (sly_data) is passed.

## Files

`index.html`, `styles.css`, `favicon.svg` — the page · `js/content.js` scenarios, levels,
cards, help lines · `js/coach.js` deterministic coach · `js/safety.js` crisis gate, `js/safety-rules.js` its word patterns ·
`js/practice-store.js` the page object (`App.page`) · `js/page-ui.js` rendering, offline
rehearsal, voice (Web Speech) · `js/chat-gate.js` consent + safety in front of the chat ·
`js/session-keys.js` session-only BYOK · `site.js` assistant mount + confirmation dialog ·
`site-actions.js` website actions · `bridge/` (built) · `runtime/` · `tests/`.

## Safety

The crisis gate is a list of word patterns from our own Hard Talks Coach project, not a clinical
tool or a crisis service. It misses some real danger, mostly indirect wording. We measured it on
AI-written lines with one labeller, not on real visitors:

| Rules | Test lines | Danger lines caught | False alarms |
| --- | --- | --- | --- |
| this site before 23 Dec 2026 | sets 1-3, 220 danger + 220 safe | 22/220 (10%) | 9/220 (4%) |
| Hard Talks Coach version 3 | set 3, unseen when scored, 100 + 100 | 73/100 (95% CI 64-81%) | 11/100 |
| **now installed** (version 4 plus this site's first list) | none unseen | no fair figure yet | no fair figure yet |

Version 4 was tuned on all three sets, so its score on them (220/220, 12 false alarms) says nothing
about new wording. When the gate fires, practice pauses and one click resumes it.

## Limits

Static hosting only; patched nsDeploy runtime copy. `write` actions (`open_scenario`,
`end_practice`) run without a dialog (they only change practice state the visitor can
redo); `save_repair_note` asks first. Every agent can see every `website_*` tool and is
scoped by instructions. The network file, including instructions, is public. The LLM
provider must allow CORS. Help-line numbers should be re-checked before launch.
