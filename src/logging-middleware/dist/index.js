"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logFatal = exports.logError = exports.logWarn = exports.logInfo = exports.logDebug = exports.Log = void 0;
const API_ENDPOINT = 'http://20.244.56.144/evaluation-service/logs';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcmF2ZWVuLnBhbmRleUBzLmFtaXR5LmVkdSIsImV4cCI6MTc1NDM3NzI3OCwiaWF0IjoxNzU0Mzc2Mzc4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMjU4MDBkMTAtY2I1Ny00NDM2LThlZTQtNDFmMjk1MDQxZjVmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJhdmVlbiBwYW5kZXkiLCJzdWIiOiJjMmU0NDY0Mi1iODk3LTRlNjgtOGJhMC1lYTlhMTg4M2ViNzYifSwiZW1haWwiOiJwcmF2ZWVuLnBhbmRleUBzLmFtaXR5LmVkdSIsIm5hbWUiOiJwcmF2ZWVuIHBhbmRleSIsInJvbGxObyI6ImEwMjMxMTk4MjIwMTYiLCJhY2Nlc3NDb2RlIjoiRnpSR2pZIiwiY2xpZW50SUQiOiJjMmU0NDY0Mi1iODk3LTRlNjgtOGJhMC1lYTlhMTg4M2ViNzYiLCJjbGllbnRTZWNyZXQiOiJ3QkZ0ZUNaeEVwR1lqd3VkIn0.y2eJv3rUym983qzW8S_Hy2jIjK0nI8RdmVFUBlbVSrg';
const Log = async (stack, level, pkg, message) => {
    try {
        const logRequest = {
            stack,
            level,
            package: pkg,
            message
        };
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${ACCESS_TOKEN}`
            },
            body: JSON.stringify(logRequest),
        });
        if (!response.ok) {
            console.error(`Logging failed: ${response.status} ${response.statusText}`);
            return;
        }
        const logResponse = await response.json();
        console.log(`Log created successfully with ID: ${logResponse.logID}`);
    }
    catch (error) {
        console.error('Error sending log:', error);
    }
};
exports.Log = Log;
// Convenience functions for different log levels
const logDebug = (pkg, message) => (0, exports.Log)('frontend', 'debug', pkg, message);
exports.logDebug = logDebug;
const logInfo = (pkg, message) => (0, exports.Log)('frontend', 'info', pkg, message);
exports.logInfo = logInfo;
const logWarn = (pkg, message) => (0, exports.Log)('frontend', 'warn', pkg, message);
exports.logWarn = logWarn;
const logError = (pkg, message) => (0, exports.Log)('frontend', 'error', pkg, message);
exports.logError = logError;
const logFatal = (pkg, message) => (0, exports.Log)('frontend', 'fatal', pkg, message);
exports.logFatal = logFatal;
//# sourceMappingURL=index.js.map