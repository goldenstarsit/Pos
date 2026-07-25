import { contextBridge } from "electron";

const api = {
  version: (): string => "0.1.0",
  platform: (): string => "desktop"
};

contextBridge.exposeInMainWorld("pos", api);

export type PosApi = typeof api;
