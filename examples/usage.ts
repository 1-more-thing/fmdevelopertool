import { FMDeveloperTool } from '../src';

/**
 * Example: Basic usage of the library
 */
async function basicExample() {
  // Create an instance with default configuration
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
  });

  try {
    // Clone a database
    const result = await devtool.clone({
      sourceFilename: '/path/to/source.fmp12',
      targetFilename: '/path/to/clone.fmp12',
      encryptionKey: 'abc',
    });

    if (result.success) {
      console.log('Clone successful!');
      console.log(result.stdout);
    } else {
      console.error('Clone failed:', result.stderr);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Example: Database recovery workflow
 */
async function recoveryExample() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
    verbose: true,
  });

  const sourceFile = '/path/to/database.fmp12';
  const encryptionKey = 'mykey';

  try {
    // Step 1: Check consistency
    console.log('Step 1: Checking database consistency...');
    const checkResult = await devtool.checkConsistency({
      sourceFilename: sourceFile,
      encryptionKey,
    });

    console.log(checkResult.stdout);

    if (!checkResult.success) {
      // Step 2: Recover the database if issues found
      console.log('Step 2: Issues detected, starting recovery...');
      const recoverResult = await devtool.recover({
        sourceFilename: sourceFile,
        targetFilename: '/path/to/database_recovered.fmp12',
        encryptionKey,
        generate: 'rebuild',
        rebuildIndex: 'now',
        bypass: true,
      });

      if (recoverResult.success) {
        console.log('Recovery completed successfully!');
        console.log(recoverResult.stdout);
      } else {
        throw new Error('Recovery failed: ' + recoverResult.stderr);
      }
    } else {
      console.log('Database is healthy!');
    }
  } catch (error) {
    console.error('Error during recovery:', error);
  }
}

/**
 * Example: Analyzing database size
 */
async function sizeAnalysisExample() {
  const devtool = new FMDeveloperTool();

  const sourceFile = '/path/to/database.fmp12';
  const tableName = 'Product Details';

  try {
    // Query total table size
    console.log('Querying table size...');
    const tableSizeResult = await devtool.querySize({
      sourceFilename: sourceFile,
      username: 'admin',
      password: 'admin',
      targetTablename: tableName,
      sizeUnit: 'mb',
    });

    console.log(tableSizeResult.stdout);

    // Get top 10 fields by size
    console.log('\nGetting top 10 fields by size...');
    const sortResult = await devtool.sortBySize({
      sourceFilename: sourceFile,
      username: 'admin',
      password: 'admin',
      targetTablename: tableName,
      quantity: 10,
      sizeUnit: 'mb',
      csvFormat: true,
    });

    console.log(sortResult.stdout);
  } catch (error) {
    console.error('Error analyzing size:', error);
  }
}

/**
 * Example: Upload databases to FileMaker Server
 */
async function uploadExample() {
  const devtool = new FMDeveloperTool();

  try {
    const result = await devtool.uploadDatabases({
      hostName: 'myhost.example.com',
      hostUsername: 'admin',
      hostPassword: 'serverpassword',
      databasePathlist: [
        '/path/to/database1.fmp12',
        '/path/to/database2.fmp12',
      ],
      encryptionKey: 'abc',
      targetFolder: 'Secure/',
      automaticallyOpenDbOff: false,
    });

    if (result.success) {
      console.log('Upload successful!');
      console.log(result.stdout);
    } else {
      console.error('Upload failed:', result.stderr);
    }
  } catch (error) {
    console.error('Error uploading:', error);
  }
}

/**
 * Example: Complete workflow - clone, encrypt, and upload
 */
async function completeWorkflow() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
    verbose: true,
  });

  const sourceFile = '/path/to/source.fmp12';
  const clonedFile = '/path/to/clone.fmp12';
  const encryptedFile = '/path/to/encrypted.fmp12';

  try {
    // Step 1: Create a clone (without data)
    console.log('Step 1: Creating clone...');
    const cloneResult = await devtool.clone({
      sourceFilename: sourceFile,
      targetFilename: clonedFile,
    });

    if (!cloneResult.success) {
      throw new Error('Clone failed: ' + cloneResult.stderr);
    }
    console.log('Clone created successfully!');

    // Step 2: Enable encryption
    console.log('\nStep 2: Enabling encryption...');
    const encryptResult = await devtool.enableEncryption({
      sourceFilename: clonedFile,
      targetFilename: encryptedFile,
      sharedID: '123',
      passcode: 'newpassword',
      passcodeHint: 'my hint',
    });

    if (!encryptResult.success) {
      throw new Error('Encryption failed: ' + encryptResult.stderr);
    }
    console.log('Encryption enabled successfully!');

    // Step 3: Upload to server
    console.log('\nStep 3: Uploading to server...');
    const uploadResult = await devtool.uploadDatabases({
      hostName: 'myhost.example.com',
      hostUsername: 'admin',
      hostPassword: 'serverpassword',
      databasePathlist: [encryptedFile],
      encryptionKey: 'newpassword',
      targetFolder: 'Secure/',
    });

    if (!uploadResult.success) {
      throw new Error('Upload failed: ' + uploadResult.stderr);
    }
    console.log('Upload completed successfully!');

    console.log('\n✅ Complete workflow finished!');
  } catch (error) {
    console.error('❌ Error in workflow:', error);
  }
}

/**
 * Example: Export schema to XML for documentation
 */
async function exportSchemaExample() {
  const devtool = new FMDeveloperTool();

  try {
    const result = await devtool.saveAsXML({
      sourceFilename: '/path/to/database.fmp12',
      username: 'admin',
      password: 'admin',
      targetFilename: '/path/to/schema.xml',
      includeDDRInfo: true,
      encryptionKey: 'abc',
    });

    if (result.success) {
      console.log('Schema exported successfully!');
      console.log('XML file created at: /path/to/schema.xml');
    } else {
      console.error('Export failed:', result.stderr);
    }
  } catch (error) {
    console.error('Error exporting schema:', error);
  }
}

/**
 * Example: Monitoring process information immediately on spawn
 */
async function processMonitoringExample() {
  const activePIDs = new Map<number, { command: string; startTime: Date }>();

  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
    onSpawn: (pid, command) => {
      // This callback fires immediately when the process spawns
      console.log(`[SPAWNED] PID: ${pid}, Command: ${command}`);
      activePIDs.set(pid, { command, startTime: new Date() });
      
      // You can now track, log, or manage the process while it's running
    },
  });

  try {
    console.log('Starting clone operation...');
    
    const result = await devtool.clone({
      sourceFilename: '/path/to/large_database.fmp12',
      targetFilename: '/path/to/clone.fmp12',
    });

    // Process has completed
    if (result.pid && activePIDs.has(result.pid)) {
      const info = activePIDs.get(result.pid)!;
      const duration = Date.now() - info.startTime.getTime();
      console.log(`[COMPLETED] PID: ${result.pid}`);
      console.log(`Duration: ${duration}ms`);
      activePIDs.delete(result.pid);
    }

    console.log(`Exit code: ${result.exitCode}`);
    console.log(`Success: ${result.success}`);
    
    if (result.success) {
      console.log('Clone completed successfully');
    } else {
      console.error('Clone failed');
      console.error(`Error: ${result.stderr}`);
    }
  } catch (error) {
    console.error('Error during clone:', error);
  }
}

/**
 * Example: Real-time process tracking with onSpawn
 */
async function realTimeProcessTracking() {
  const processLog: Array<{
    pid: number;
    command: string;
    status: 'running' | 'completed' | 'failed';
    startTime: Date;
    endTime?: Date;
  }> = [];

  const devtool = new FMDeveloperTool({
    onSpawn: (pid, command) => {
      // Log immediately when process starts
      console.log(`🚀 Process started: ${command} (PID: ${pid})`);
      processLog.push({
        pid,
        command,
        status: 'running',
        startTime: new Date(),
      });
    },
  });

  try {
    // Operation 1
    console.log('\n--- Starting consistency check ---');
    const check = await devtool.checkConsistency({
      sourceFilename: '/path/to/database.fmp12',
    });
    updateProcessLog(processLog, check.pid, check.success);

    // Operation 2
    console.log('\n--- Starting clone ---');
    const clone = await devtool.clone({
      sourceFilename: '/path/to/database.fmp12',
      targetFilename: '/path/to/clone.fmp12',
    });
    updateProcessLog(processLog, clone.pid, clone.success);

    // Operation 3
    console.log('\n--- Querying size ---');
    const size = await devtool.querySize({
      sourceFilename: '/path/to/database.fmp12',
      targetTablename: 'Products',
      sizeUnit: 'mb',
    });
    updateProcessLog(processLog, size.pid, size.success);

    // Print final summary
    console.log('\n=== Process Execution Summary ===');
    processLog.forEach((log) => {
      const duration = log.endTime
        ? log.endTime.getTime() - log.startTime.getTime()
        : 'N/A';
      const statusIcon = log.status === 'completed' ? '✓' : log.status === 'failed' ? '✗' : '⏳';
      console.log(`${statusIcon} ${log.command} (PID: ${log.pid})`);
      console.log(`   Status: ${log.status}`);
      console.log(`   Duration: ${duration}ms`);
    });
  } catch (error) {
    console.error('Error:', error);
  }
}

function updateProcessLog(
  processLog: Array<{ pid: number; status: string; endTime?: Date }>,
  pid: number | undefined,
  success: boolean
) {
  if (!pid) return;
  
  const entry = processLog.find((p) => p.pid === pid);
  if (entry) {
    entry.status = success ? 'completed' : 'failed';
    entry.endTime = new Date();
    console.log(`✅ Process ${pid} ${entry.status}`);
  }
}

/**
 * Example: Logging PIDs for multiple operations
 */
async function multipleOperationsWithLogging() {
  const devtool = new FMDeveloperTool();
  const operations: Array<{ name: string; pid?: number; success: boolean }> = [];

  try {
    // Operation 1: Check consistency
    console.log('Operation 1: Checking consistency...');
    const check = await devtool.checkConsistency({
      sourceFilename: '/path/to/database.fmp12',
    });
    operations.push({ name: 'checkConsistency', pid: check.pid, success: check.success });

    // Operation 2: Clone
    console.log('Operation 2: Cloning database...');
    const clone = await devtool.clone({
      sourceFilename: '/path/to/database.fmp12',
      targetFilename: '/path/to/clone.fmp12',
    });
    operations.push({ name: 'clone', pid: clone.pid, success: clone.success });

    // Operation 3: Query size
    console.log('Operation 3: Querying size...');
    const size = await devtool.querySize({
      sourceFilename: '/path/to/database.fmp12',
      targetTablename: 'Products',
      sizeUnit: 'mb',
    });
    operations.push({ name: 'querySize', pid: size.pid, success: size.success });

    // Log summary
    console.log('\n=== Operations Summary ===');
    operations.forEach((op, index) => {
      console.log(`${index + 1}. ${op.name}`);
      console.log(`   PID: ${op.pid || 'N/A'}`);
      console.log(`   Success: ${op.success ? '✓' : '✗'}`);
    });
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run examples
if (require.main === module) {
  console.log('=== FileMaker Developer Tool Examples ===\n');
  
  // Uncomment the example you want to run:
  // basicExample();
  // recoveryExample();
  // sizeAnalysisExample();
  // uploadExample();
  // completeWorkflow();
  // exportSchemaExample();
  // processMonitoringExample();
  // realTimeProcessTracking();
  // multipleOperationsWithLogging();
}
