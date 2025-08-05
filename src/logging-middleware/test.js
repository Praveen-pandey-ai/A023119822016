const { Log, logInfo, logError, logDebug } = require('./dist/index.js');

// Test the logging middleware
async function testLogging() {
  console.log('Testing logging middleware...');
  
  try {
    // Test basic logging
    await Log('frontend', 'info', 'test', 'This is a test log message');
    
    // Test convenience functions
    await logInfo('component', 'Component loaded successfully');
    await logDebug('api', 'API call initiated');
    await logError('handler', 'Error occurred in handler');
    
    console.log('All logging tests completed successfully!');
  } catch (error) {
    console.error('Logging test failed:', error);
  }
}

testLogging(); 