package de.streuland.telemetry;
public final class TelemetryProducer {
  private TelemetryProducer() {}
  public static void serverStarted(String playerBucket) {
    try {
      if (!"1".equals(System.getenv("TELEMETRY_OPT_IN"))) return;
      // Forward to Telemetry when endpoint configured. Buckets only.
    } catch (Exception ignored) {}
  }
}
