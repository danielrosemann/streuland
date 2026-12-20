# Telemetry (opt-in, default off)

Same schema as the infra-pilot / ai-chat-webui / ed-docs SDKs:
`{app, version, event, props, ts}`, batched as `{"events": [...]}`.

- **Default off.** Nothing is queued or sent unless the operator explicitly
  enables opt-in (`telemetry.opt-in: true` in config, wired in a follow-up).
- **Never collected:** player names/UUIDs, chat, world/plot names, IPs,
  hostnames, paths, tokens. Forbidden keys are filtered in code
  (`Telemetry.clean`), string values are capped at 40 chars, no spaces.
- **Allowed shape:** counters and buckets only, e.g. `server_snapshot`
  with `players_bucket` / `plots_bucket`.
- **No producers yet.** This step adds the SDK only; connecting events and
  a collector endpoint is a separate, explicit decision.
- Telemetry failures are swallowed: `flush()` returns 0 and never throws
  into plugin code.
