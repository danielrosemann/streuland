# Streuland

Natural plots in a normal Minecraft world, without the ugly grid: a Paper plugin that scatters plots randomly through vanilla terrain, connects them with paths, and protects each plot for its owner.

**What you need:** a Paper 1.16.5 server, Java 17+ and Maven 3.8+ to build.

**Build it (one command):**

```bash
git clone https://github.com/danielrosemann/streuland.git && cd streuland && mvn clean package
# copy the jar from target/ into your server's plugins/ folder and restart
```

**What actually runs today:** plot create/own/trust/delete, protection states (`PATH`, `PLOT_UNCLAIMED`, `PLOT_CLAIMED`), automatic path generation, districts and neighbourhoods, plot upgrades, market and approvals, YAML + SQLite storage with automatic schema migration, clans with quota/diplomacy/chunk wars, market stalls (`/markt`), a path pass for exploring other players' paths, and custom plot roles. Economy features need a Vault-compatible economy plugin.

## Start here (beginners)

1. Build the jar and drop it into `plugins/`.
2. Start the server; configs appear under `plugins/Streuland/`.
3. In game: `/plot create`, then `/plot home`. Full command flows are in `docs/examples/command-flows.md`.

## Commands

- `/plot create|info|list|home` — your plots · `/plot trust <player>` / `untrust` — helpers
- `/plot wegpass` — path pass · `/district ...` — districts · `/plotapprove ...` — approvals
- `/clan ...` — clans · `/markt ...` — market stalls · `/streuland ...` — diagnostics

## Configuration

Generated on first start from `src/main/resources/`: `config.yml`, `world_main.yml`, `world_nether.yml`, `world_end.yml`, `plot-upgrades.yml`, `quests.yml`, `messages_en.yml` / `messages_de.yml`. See `docs/features/one-chunk-civilization.md` for clan, war, path pass and market config, and `docs/README.md` for the documentation index.

## Troubleshooting

- **Dependency errors:** check internet access to the Maven repos in `pom.xml`.
- **Plugin does not load:** check the Paper version and logs for soft dependencies (`Vault`, `WorldGuard`).
- **Broken config:** delete the invalid file in `plugins/Streuland/` and let it regenerate.
- **Economy dead:** install a Vault-compatible economy plugin; without it, path pass, market and war rewards cannot work.

## History

Started 2026-02-01. Daniel liked "CB Nature" on GrieferGames, but that citybuild died and ended up as AFK farms. Vanilla world generation can make far more natural plots than the standard grid — that is the whole idea.

## Licence

MIT for new releases from 2026-10-24, see [LICENSE](LICENSE). Earlier releases remain GNU GPLv3.

## Resources

- [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)
- [Cheat sheet](cheat-sheet.md)
