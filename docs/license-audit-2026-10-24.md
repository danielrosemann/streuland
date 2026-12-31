# Licence Audit: Switching Future Releases to MIT (as of 2026-10-24)

> Technical inventory, not legal advice.

## 1. Result

The repository owner confirmed that all four author entries appearing in
the git history are attributable to him and that no third-party rights
exist in the contributions. On this basis the repository licence details
were switched to MIT for **new releases from 2026-10-24**. Earlier
releases remain under GNU GPLv3.

The confirmation is a statement by the owner, not an independent check of
authorship or the legal situation. No release was created or published.

Before an MIT release, the distribution licences of bundled and transitive
dependencies and the required licence notices in the actually built
artefact still need verification. This concerns release compliance, not
the licensing of the project's own code.

## 2. Current licence status (evidence)

- `LICENSE`: MIT License, Copyright (c) 2026 Daniel Rosemann.
- `README.md` and `pom.xml`: MIT for new releases from 2026-10-24; earlier
  releases remain GPLv3.
- No tags in the repository. The earlier GPL licence file remains in the
  corresponding historical git states.
- Commit `236fd54` ("refactor: improve professionalism and update to GNU GPLv3"): deliberate GPL-3.0 choice.
- No `COPYING`, no `NOTICE`, no `CLA.md`, no DCO. `CONTRIBUTING.md` contains **no** rights or
  licence transfer clause.
- No SPDX identifiers and no copyright headers found in the sources checked
  (sample: `src/main/java/de/streuland/StreulandPlugin.java`, `src/main/resources/plugin.yml` — no hits).
- `THIRD_PARTY_NOTICES.md` lists third-party components and so far contains a note on
  GPL-3.0 obligations. Align the note before a future MIT release with the concrete dependencies
  and the respective distribution; historical GPL distributions remain unaffected.
- No fork indication, no git submodules (`git submodule status` empty), no `package.json` (JS files under
  `src/` without npm manifest — only Maven is relevant). `plugins/Streuland/` contains only generated
  `messages_*.yml`. No shipped fonts/binary files found.

## 3. Dependency analysis (from `pom.xml`, without builds run — data unconfirmed, check notes)

| Name | Version | Licence (assumption, unconfirmed) | Type | Use | Source | Assessment | Next step |
|---|---|---|---|---|---|---|---|
| paper-api | 1.16.5-R0.1-SNAPSHOT | GPL-3.0 (check upstream statement) | direct, `provided` | runtime link against Paper server, not shaded | pom.xml | conditional | check upstream licence of exact version on the artefact |
| VaultAPI | 1.7 (com.github.MilkBowl via JitPack) | unresolved (LGPL variant suspected, unconfirmed) | direct, `provided` | economy integration at runtime | pom.xml | unresolved | confirm licence of version 1.7 from source/SPDX |
| snakeyaml | 1.33 | Apache-2.0 (unconfirmed) | direct, compile → shade candidate | config YAML, embedded in jar | pom.xml | unproblematic (to confirm) | check artefact licence |
| gson | 2.10.1 | Apache-2.0 (unconfirmed) | direct, compile → shade candidate | JSON, embedded in jar | pom.xml | unproblematic (to confirm) | check artefact licence |
| Java-WebSocket | 1.5.6 | MIT (unconfirmed) | direct, compile → shade candidate | dashboard realtime, embedded in jar | pom.xml | unproblematic (to confirm) | check artefact licence |
| sqlite-jdbc | 3.46.0.0 | Apache-2.0 (unconfirmed) | direct, compile → shade candidate | SQLite persistence, embedded in jar | pom.xml | unproblematic (to confirm) | check artefact licence, note native libs |
| junit-jupiter | 5.10.2 | EPL-2.0 (unconfirmed) | test (`test` scope) | tests, not distributed | pom.xml | unproblematic | no action, exclude from distribution |
| mockito-core | 5.11.0 | MIT (unconfirmed) | test | tests, not distributed | pom.xml | unproblematic | no action |
| MockBukkit-v1.16 | 1.5.2 | unresolved (MIT suspected, unconfirmed) | test | tests, not distributed | pom.xml | unresolved | confirm licence (follows Bukkit GPL origin?) |
| fastutil | 8.5.12 | Apache-2.0 (unconfirmed) | test | tests, not distributed | pom.xml | unproblematic | no action |
| WorldGuard | no version in pom | unresolved | optional/runtime (README: soft dependency) | compatibility hooks | README.md | unresolved | clarify whether bundled or only referenced |

Notes:
- `maven-shade-plugin 3.5.1` without visible relocations: compile dependencies are **embedded**
  in the distributed jar — relevant for the licence report and copyleft obligations, but no standalone
  MIT blocker for own code (no dependency was removed or replaced).
- Paper API is `provided` (not embedded), but the plugin runs as a derivative on a GPL-licensed
  platform: MIT licensing of own code is legally different from the GPL obligations of the
  **combined distribution** — clarify legally before an MIT release.
- No GPL/AGPL found in compile scope; all copyleft notes above are usage statements, not
  proof statements.

## 4. Contributor and rights analysis

Git metadata contains four author combinations, including `DaaanielTV`, `Daniel Rosemann`
and `Daniel`. The owner expressly confirmed that all four entries are attributable to him
and that no rights of employers, clients or other third parties exist in the contributions.
Commit history alone does not prove these statements.

## 5. Changed files

- `LICENSE`: MIT text with copyright year 2026.
- `README.md`: effective date for new releases and continued validity for earlier releases clarified.
- `pom.xml`: Maven licence metadata set to MIT.
- `docs/license-audit-2026-10-24.md`: findings and open release checks updated.
- No changes to application logic or dependencies.

## 6. Still required measures (priority)

1. **Before the first MIT release:** verify licences of all exact dependency versions and transitives
   against source artefacts/official statements; check the final shade artefact and attach necessary
   third-party licence texts/notices.
2. **WorldGuard/MockBukkit:** continue clarifying whether bundled or only referenced; verify the
   licence of test dependency MockBukkit.
3. **Earlier releases:** for a concrete publication ensure their GPLv3 licence
   and associated obligations for the respective artefact remain.

## 7. Validation

- `git status --short`, `git log`, `git remote -v`,
  `git tag -l` (no tags), `git submodule status` (empty): done, read-only.
- `LICENSE` (before GPL-3.0 full text, then MIT), `README.md` (licence section), `CONTRIBUTING.md` (no
  rights clause), `THIRD_PARTY_NOTICES.md`, `pom.xml` (dependencies + shade without relocations),
  `src/main/resources/plugin.yml`, sample source headers: done, read-only.
`git diff --check` passed; the Maven POM was validated with the XML parser and the
MIT metadata checked. Maven is not installed in the environment, so
`mvn validate` was not run. No application logic changed. Dependencies were
not downloaded and the shade artefact licence report is still open.

## Release recommendation

Repository metadata is set to MIT for new releases from 2026-10-24. Before
an actual MIT release the dependency and artefact checks named in §6 remain
required. This audit is not legal advice or a guarantee of licence
compatibility of the overall artefact.
