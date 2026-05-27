# synthux-jira-mock

Standalone HTTP service that renders Jira/Atlassian-style issue tracker pages
for the [SynthUX](https://github.com/JacobFV/synthux) virtual internet.

Vendored into the parent repo as
[`sim/services/jira-mock`](https://github.com/JacobFV/synthux/tree/main/sim/services/jira-mock).

## Run

```bash
node src/server.mjs                      # 127.0.0.1:5183
JIRA_MOCK_PORT=6183 node src/server.mjs  # override port
JIRA_MOCK_HOST=0.0.0.0 node src/server.mjs
```

Zero dependencies — pure Node 18+ stdlib.

## Routes

- `GET  /healthz` — readiness check (`{ok: true, service: 'jira-mock'}`)
- `GET  /` — projects landing
- `GET  /projects/<KEY>` — project summary
- `GET  /projects/<KEY>/board` — kanban board (Backlog / In Progress / In Review / Done)
- `GET  /browse/<KEY>-<n>` — issue detail
- `GET  /projects/<KEY>/issues/new` — create-issue form
- `POST /projects/<KEY>/issues/new` — create issue (urlencoded body)

## Wiring into the SynthUX virtual internet

Mounted at `/web/jira`. The OS sim browser apps rewrite `*.atlassian.net/...`
and `jira.com/...` URLs to `<internet-url>/web/jira/...`.

See [`docs/services.md`](https://github.com/JacobFV/synthux/blob/main/docs/services.md).
