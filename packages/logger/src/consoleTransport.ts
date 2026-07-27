import type { LogEntry, LogTransport } from "./transport.js";

export class ConsoleTransport implements LogTransport {
  write(entry: LogEntry): void {
    console.log(
      `[${entry.timestamp}] [${entry.level}] ${entry.message}`
    );
  }
}
