# streuland - cheat sheet

- **What:** Minecraft Paper plot plugin with invite system (ShadowUnity ecosystem).
- **Stack:** Java/Maven Paper plugin (281 files) + JS invite API with own HS256 JWT.
- **Hardest problem:** Invite codes were never checked with canUse(): expired/exhausted codes went through.
- **Would do better:** Run the Java plugin tests with a JDK; they are unverified in the build VM.
- **Buzzword:** JWT
