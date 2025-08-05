import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Chip,
  Alert,
  Snackbar,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  ContentCopy,
  Launch,
  Add,
  Delete,
  Analytics
} from '@mui/icons-material';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

// Import logging middleware
import { logInfo, logError, logDebug } from './logging-middleware/index';
import LoggingTestButton from './LoggingTestButton';

// Types
interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: Date;
  expiresAt: Date;
  clicks: number;
  clickData: ClickData[];
}

interface ClickData {
  timestamp: Date;
  source: string;
  location: string;
}

// Mock data storage (in real app, this would be in a database)
let urlStorage: ShortenedUrl[] = [];

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// URL Shortener Component
const UrlShortener: React.FC = () => {
  const [urls, setUrls] = useState<Array<{
    originalUrl: string;
    validity: string;
    shortCode: string;
  }>>([{ originalUrl: '', validity: '', shortCode: '' }]);
  const [shortenedUrls, setShortenedUrls] = useState<ShortenedUrl[]>([]);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  useEffect(() => {
    logInfo('page', 'URL Shortener page loaded');
    // Load existing URLs from storage
    setShortenedUrls(urlStorage);
  }, []);

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const generateShortCode = (): string => {
    return Math.random().toString(36).substring(2, 8);
  };

  const addUrlField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { originalUrl: '', validity: '', shortCode: '' }]);
      logDebug('component', 'Added new URL input field');
    }
  };

  const removeUrlField = (index: number) => {
    setUrls(urls.filter((_, i) => i !== index));
    logDebug('component', `Removed URL input field at index ${index}`);
  };

  const updateUrl = (index: number, field: string, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = { ...newUrls[index], [field]: value };
    setUrls(newUrls);
  };

  const handleSubmit = async () => {
    try {
      logInfo('component', 'Starting URL shortening process');
      
      // Validate all URLs
      const validUrls = urls.filter(url => url.originalUrl.trim());
      if (validUrls.length === 0) {
        setError('Please enter at least one URL');
        logError('component', 'No URLs provided for shortening');
        return;
      }

      // Validate each URL
      for (const url of validUrls) {
        if (!validateUrl(url.originalUrl)) {
          setError(`Invalid URL: ${url.originalUrl}`);
          logError('component', `Invalid URL provided: ${url.originalUrl}`);
          return;
        }
      }

      // Create shortened URLs
      const newShortenedUrls: ShortenedUrl[] = validUrls.map(url => {
        const shortCode = url.shortCode || generateShortCode();
        const validityMinutes = parseInt(url.validity) || 30;
        const createdAt = new Date();
        const expiresAt = new Date(createdAt.getTime() + validityMinutes * 60000);

        return {
          id: Math.random().toString(36).substring(2, 15),
          originalUrl: url.originalUrl,
          shortCode,
          shortUrl: `${window.location.origin}/${shortCode}`,
          createdAt,
          expiresAt,
          clicks: 0,
          clickData: []
        };
      });

      // Check for duplicate short codes
      const allShortCodes = [...shortenedUrls.map(u => u.shortCode), ...newShortenedUrls.map(u => u.shortCode)];
      const uniqueShortCodes = new Set(allShortCodes);
      if (allShortCodes.length !== uniqueShortCodes.size) {
        setError('Duplicate short codes detected. Please use different codes.');
        logError('component', 'Duplicate short codes detected');
        return;
      }

      // Add to storage
      urlStorage = [...urlStorage, ...newShortenedUrls];
      setShortenedUrls(urlStorage);
      setUrls([{ originalUrl: '', validity: '', shortCode: '' }]);
      setSuccess('URLs shortened successfully!');
      logInfo('component', `Successfully shortened ${newShortenedUrls.length} URLs`);

    } catch (error) {
      setError('An error occurred while shortening URLs');
      logError('component', `Error shortening URLs: ${error}`);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setSuccess('Copied to clipboard!');
    logInfo('component', 'URL copied to clipboard');
  };

  const handleRedirect = (shortCode: string) => {
    const url = shortenedUrls.find(u => u.shortCode === shortCode);
    if (url) {
      // Simulate click tracking
      url.clicks++;
      url.clickData.push({
        timestamp: new Date(),
        source: 'direct',
        location: 'Unknown'
      });
      setShortenedUrls([...shortenedUrls]);
      logInfo('component', `Redirecting to: ${url.originalUrl}`);
      window.open(url.originalUrl, '_blank');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Create Short URLs
        </Typography>
        
        {urls.map((url, index) => (
          <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ flex: '1 1 50%', minWidth: '200px' }}>
                <TextField
                  fullWidth
                  label="Original URL"
                  value={url.originalUrl}
                  onChange={(e) => updateUrl(index, 'originalUrl', e.target.value)}
                  placeholder="https://example.com"
                />
              </Box>
              <Box sx={{ flex: '1 1 25%', minWidth: '150px' }}>
                <TextField
                  fullWidth
                  label="Validity (minutes)"
                  type="number"
                  value={url.validity}
                  onChange={(e) => updateUrl(index, 'validity', e.target.value)}
                  placeholder="30"
                />
              </Box>
              <Box sx={{ flex: '1 1 20%', minWidth: '120px' }}>
                <TextField
                  fullWidth
                  label="Custom Code"
                  value={url.shortCode}
                  onChange={(e) => updateUrl(index, 'shortCode', e.target.value)}
                  placeholder="Optional"
                />
              </Box>
              <Box sx={{ flex: '0 0 auto', display: 'flex', alignItems: 'center' }}>
                <IconButton 
                  onClick={() => removeUrlField(index)}
                  disabled={urls.length === 1}
                  color="error"
                >
                  <Delete />
                </IconButton>
              </Box>
            </Box>
          </Box>
        ))}
        
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={addUrlField}
            disabled={urls.length >= 5}
          >
            Add URL
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={urls.every(url => !url.originalUrl.trim())}
          >
            Shorten URLs
          </Button>
        </Box>
      </Paper>

      {shortenedUrls.length > 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Your Shortened URLs
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {shortenedUrls.map((url) => (
              <Card key={url.id}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {url.shortUrl}
                  </Typography>
                  <Typography color="textSecondary" gutterBottom>
                    Original: {url.originalUrl}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                    <Chip label={`Clicks: ${url.clicks}`} size="small" />
                    <Chip 
                      label={`Expires: ${url.expiresAt.toLocaleString()}`} 
                      size="small" 
                      color={url.expiresAt < new Date() ? 'error' : 'default'}
                    />
                  </Box>
                </CardContent>
                <CardActions>
                  <Tooltip title="Copy URL">
                    <IconButton onClick={() => copyToClipboard(url.shortUrl)}>
                      <ContentCopy />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Visit URL">
                    <IconButton onClick={() => handleRedirect(url.shortCode)}>
                      <Launch />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="View Analytics">
                    <IconButton>
                      <Analytics />
                    </IconButton>
                  </Tooltip>
                </CardActions>
              </Card>
            ))}
          </Box>
        </Paper>
      )}

      <Snackbar open={!!error} autoHideDuration={6000} onClose={() => setError('')}>
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      </Snackbar>

      <Snackbar open={!!success} autoHideDuration={6000} onClose={() => setSuccess('')}>
        <Alert severity="success" onClose={() => setSuccess('')}>
          {success}
        </Alert>
      </Snackbar>
    </Container>
  );
};

// Redirect Component
const RedirectComponent: React.FC = () => {
  const { shortCode } = useParams<{ shortCode: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    logInfo('page', `Redirect attempt for shortCode: ${shortCode}`);
    
    const url = urlStorage.find(u => u.shortCode === shortCode);
    if (url) {
      if (url.expiresAt < new Date()) {
        logError('component', `URL expired: ${url.shortCode}`);
        navigate('/');
        return;
      }
      
      // Track click
      url.clicks++;
      url.clickData.push({
        timestamp: new Date(),
        source: 'redirect',
        location: 'Unknown'
      });
      
      logInfo('component', `Redirecting to: ${url.originalUrl}`);
      window.location.href = url.originalUrl;
    } else {
      logError('component', `Short code not found: ${shortCode}`);
      navigate('/');
    }
  }, [shortCode, navigate]);

  return (
    <Container maxWidth="sm" sx={{ mt: 4, textAlign: 'center' }}>
      <Typography variant="h6">
        Redirecting...
      </Typography>
    </Container>
  );
};

// Main App Component
const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            AFFORDMED® - URL Shortener
          </Typography>
          <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
            Technology, Innovation & Affordability
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg">
        <LoggingTestButton />
      </Container>
      <Routes>
        <Route path="/" element={<UrlShortener />} />
        <Route path="/:shortCode" element={<RedirectComponent />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
