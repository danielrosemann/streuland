package de.streuland.telemetry;
import java.util.Map;
public final class TelemetryProducer {
  private TelemetryProducer() {}
  public static void serverStarted(String playerBucket) {
    try {
      boolean optIn = "1".equals(System.getenv("TELEMETRY_OPT_IN"));
      String endpoint = System.getenv("TELEMETRY_ENDPOINT");
      Telemetry t = Telemetry.fromConfig("dev", optIn, endpoint);
      if (t.event("server_started", Map.of("player_bucket", playerBucket))) t.flush();
    } catch (Exception ignored) {}
  }
}
