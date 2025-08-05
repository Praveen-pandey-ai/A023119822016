interface LogRequest {
  stack: 'backend' | 'frontend';
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  package: string;
  message: string;
}

interface LogResponse {
  logID: string;
  message: string;
}

const API_ENDPOINT = 'http://20.244.56.144/evaluation-service/logs';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcmF2ZWVuLnBhbmRleUBzLmFtaXR5LmVkdSIsImV4cCI6MTc1NDM3NzI3OCwiaWF0IjoxNzU0Mzc2Mzc4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMjU4MDBkMTAtY2I1Ny00NDM2LThlZTQtNDFmMjk1MDQxZjVmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJhdmVlbiBwYW5kZXkiLCJzdWIiOiJjMmU0NDY0Mi1iODk3LTRlNjgtOGJhMC1lYTlhMTg4M2ViNzYifSwiZW1haWwiOiJwcmF2ZWVuLnBhbmRleUBzLmFtaXR5LmVkdSIsIm5hbWUiOiJwcmF2ZWVuIHBhbmRleSIsInJvbGxObyI6ImEwMjMxMTk4MjIwMTYiLCJhY2Nlc3NDb2RlIjoiRnpSR2pZIiwiY2xpZW50SUQiOiJjMmU0NDY0Mi1iODk3LTRlNjgtOGJhMC1lYTlhMTg4M2ViNzYiLCJjbGllbnRTZWNyZXQiOiJ3QkZ0ZUNaeEVwR1lqd3VkIn0.y2eJv3rUym983qzW8S_Hy2jIjK0nI8RdmVFUBlbVSrg';

export const Log = async (
  stack: 'backend' | 'frontend',
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal',
  pkg: string,
  message: string
): Promise<void> => {
  try {
    const logRequest: LogRequest = {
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

    const logResponse: LogResponse = await response.json();
    console.log(`Log created successfully with ID: ${logResponse.logID}`);
  } catch (error) {
    console.error('Error sending log:', error);
  }
};

// Convenience functions for different log levels
export const logDebug = (pkg: string, message: string) => 
  Log('frontend', 'debug', pkg, message);

export const logInfo = (pkg: string, message: string) => 
  Log('frontend', 'info', pkg, message);

export const logWarn = (pkg: string, message: string) => 
  Log('frontend', 'warn', pkg, message);

export const logError = (pkg: string, message: string) => 
  Log('frontend', 'error', pkg, message);

export const logFatal = (pkg: string, message: string) => 
  Log('frontend', 'fatal', pkg, message); 