export declare const Log: (stack: 'backend' | 'frontend', level: 'debug' | 'info' | 'warn' | 'error' | 'fatal', pkg: string, message: string) => Promise<void>;
export declare const logDebug: (pkg: string, message: string) => Promise<void>;
export declare const logInfo: (pkg: string, message: string) => Promise<void>;
export declare const logWarn: (pkg: string, message: string) => Promise<void>;
export declare const logError: (pkg: string, message: string) => Promise<void>;
export declare const logFatal: (pkg: string, message: string) => Promise<void>;
//# sourceMappingURL=index.d.ts.map