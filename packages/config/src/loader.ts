/**
 * Configuration loader.
 */

import { APP_NAME, APP_VERSION } from "./constants.js";
import { getEnvironment } from "./environment.js";

export function loadConfig() {
  return {
    appName: APP_NAME,
    version: APP_VERSION,
    environment: getEnvironment()
  };
}
