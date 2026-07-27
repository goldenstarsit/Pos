import { LogLevel } from "./levels.js";
import { ConsoleTransport } from "./consoleTransport.js";
import type { LogEntry, LogTransport } from "./transport.js";
import { APP_NAME } from "@pos/config";

const transport: LogTransport = new ConsoleTransport();

function write(level: LogLevel, message: string): void {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    message: `[${APP_NAME}] ${message}`
  };

  transport.write(entry);
}

export const logger = {
  debug(message: string): void {
    write(LogLevel.DEBUG, message);
  },

  info(message: string): void {
    write(LogLevel.INFO, message);
  },

  warn(message: string): void {
    write(LogLevel.WARN, message);
  },

  error(message: string): void {
    write(LogLevel.ERROR, message);
  }
};
