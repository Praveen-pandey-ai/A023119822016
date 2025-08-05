import React, { useState } from 'react';
import { Button, Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import { logInfo, logError, logDebug, logWarn, logFatal } from './logging-middleware/index';

const LoggingTestButton: React.FC = () => {
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const runLoggingTest = async () => {
    setLoading(true);
    const logs: string[] = [];
    try {
      logs.push('Testing logInfo...');
      await logInfo('component', 'Frontend logInfo test');
      logs.push('logInfo: Success!');

      logs.push('Testing logDebug...');
      await logDebug('component', 'Frontend logDebug test');
      logs.push('logDebug: Success!');

      logs.push('Testing logWarn...');
      await logWarn('component', 'Frontend logWarn test');
      logs.push('logWarn: Success!');

      logs.push('Testing logError...');
      await logError('component', 'Frontend logError test');
      logs.push('logError: Success!');

      logs.push('Testing logFatal...');
      await logFatal('component', 'Frontend logFatal test');
      logs.push('logFatal: Success!');
    } catch (err) {
      logs.push('A logging call failed: ' + (err as Error).toString());
    }
    setResults(logs);
    setLoading(false);
  };

  return (
    <Box sx={{ my: 4 }}>
      <Typography variant="h6" gutterBottom>Test Logging Middleware</Typography>
      <Button variant="contained" onClick={runLoggingTest} disabled={loading} sx={{ mb: 2 }}>
        {loading ? 'Testing Logging...' : 'Run Logging Test'}
      </Button>
      <List>
        {results.map((result, idx) => (
          <ListItem key={idx}>
            <ListItemText primary={result} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default LoggingTestButton; 