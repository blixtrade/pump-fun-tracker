export declare const FEED_URL: string;

export interface LaunchFilterOptions {
  minDevBuy?: number;
  maxDevBuy?: number;
  name?: string | RegExp | null;
  exclude?: string | RegExp | null;
}

export interface ConnectOptions {
  url?: string;
  onLaunch?: (launch: Record<string, unknown>) => void;
  onMigration?: (migration: Record<string, unknown>) => void;
  onStatus?: (status: string) => void;
  onError?: (error: unknown) => void;
  WebSocketImpl?: typeof WebSocket;
  [key: string]: unknown;
}

export declare function cleanText(value: unknown, max?: number): string;
export declare function parseLaunch(msg: Record<string, unknown>): Record<string, unknown> | null;
export declare function parseMigration(msg: Record<string, unknown>): Record<string, unknown> | null;
export declare function makeFilter(options?: LaunchFilterOptions): (launch: Record<string, unknown>) => boolean;
export declare function connect(options?: ConnectOptions): { close: () => void; [key: string]: unknown };
