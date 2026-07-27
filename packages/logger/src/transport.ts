import { LogLevel } from "./levels.js";

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
}

export interface LogTransport {
  write(entry: LogEntry): void;
}
