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
}
