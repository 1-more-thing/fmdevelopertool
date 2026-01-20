import {
  FMDeveloperTool,
  CommandNotAvailableError,
  getAvailableCommands,
  parseVersion,
} from '../src';

/**
 * Example: Detecting and working with CLI version
 */
async function versionDetectionExample() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
  });

  try {
    // Get the version automatically
    const version = await devtool.getVersion();
    console.log('Detected CLI version:', version.raw);
    console.log('Major:', version.major);
    console.log('Minor:', version.minor);
    console.log('Update:', version.update);
    console.log('Build:', version.build);
  } catch (error) {
    console.error('Error detecting version:', error);
  }
}

/**
 * Example: Manual version specification
 */
async function manualVersionExample() {
  // Specify version manually (useful for testing or when CLI is not available)
  const devtool = new FMDeveloperTool({
    version: '22.0.4.427',
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
  });

  const version = await devtool.getVersion();
  console.log('Using CLI version:', version.raw);
}

/**
 * Example: Checking available commands for a version
 */
async function checkAvailableCommandsExample() {
  const versionString = '22.0.4.427';
  const version = parseVersion(versionString);
  
  const availableCommands = getAvailableCommands(version);
  console.log(`Available commands in version ${versionString}:`);
  availableCommands.forEach((cmd) => console.log(`  - ${cmd}`));
}

/**
 * Example: Handling version-specific errors
 */
async function handleVersionErrorExample() {
  const devtool = new FMDeveloperTool({
    version: '22.0.4.427',
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
  });

  try {
    // Try to use a command
    await devtool.clone({
      sourceFilename: '/path/to/source.fmp12',
      targetFilename: '/path/to/clone.fmp12',
    });
  } catch (error) {
    if (error instanceof CommandNotAvailableError) {
      console.error('Command not available:', error.message);
      // Handle gracefully - maybe try an alternative approach
    } else {
      console.error('Other error:', error);
    }
  }
}

/**
 * Example: Skip version checking (use with caution)
 */
async function skipVersionCheckExample() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
    skipVersionCheck: true, // Disable version checking
  });

  try {
    // Commands will execute without version validation
    // Use this only if you're certain the command is available
    await devtool.clone({
      sourceFilename: '/path/to/source.fmp12',
      targetFilename: '/path/to/clone.fmp12',
    });
    console.log('Command executed without version check');
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Example: Feature detection pattern
 */
async function featureDetectionPattern() {
  const devtool = new FMDeveloperTool();

  try {
    const version = await devtool.getVersion();
    console.log(`Using FileMaker CLI version: ${version.raw}`);

    // Check if a specific command is available before using it
    const availableCommands = getAvailableCommands(version);
    
    if (availableCommands.includes('uploadDatabases')) {
      console.log('Upload feature is available');
      // Proceed with upload
    } else {
      console.log('Upload feature is not available in this version');
      // Use alternative method
    }

    if (availableCommands.includes('sortBySize')) {
      console.log('Size analysis feature is available');
      // Proceed with size analysis
    } else {
      console.log('Size analysis not available, using basic querySize');
      // Fallback to basic querySize
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Example: Version-aware workflow
 */
async function versionAwareWorkflow() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin',
  });

  const sourceFile = '/path/to/database.fmp12';

  try {
    const version = await devtool.getVersion();
    console.log(`FileMaker CLI version: ${version.raw}`);

    // Always available basic operations
    console.log('Step 1: Checking consistency...');
    const checkResult = await devtool.checkConsistency({
      sourceFilename: sourceFile,
    });

    if (!checkResult.success) {
      console.log('Step 2: Recovering database...');
      await devtool.recover({
        sourceFilename: sourceFile,
        targetFilename: '/path/to/recovered.fmp12',
        generate: 'rebuild',
      });
    }

    // Feature-gated operations
    const commands = getAvailableCommands(version);
    
    if (commands.includes('sortBySize')) {
      console.log('Step 3: Analyzing database size (advanced)...');
      const sizeResult = await devtool.sortBySize({
        sourceFilename: sourceFile,
        targetTablename: 'Products',
        quantity: 10,
        sizeUnit: 'mb',
      });
      console.log(sizeResult.stdout);
    } else if (commands.includes('querySize')) {
      console.log('Step 3: Querying database size (basic)...');
      const sizeResult = await devtool.querySize({
        sourceFilename: sourceFile,
        targetTablename: 'Products',
        sizeUnit: 'mb',
      });
      console.log(sizeResult.stdout);
    }

    console.log('✅ Workflow completed successfully!');
  } catch (error) {
    if (error instanceof CommandNotAvailableError) {
      console.error('❌ Feature not available:', error.message);
    } else {
      console.error('❌ Error:', error);
    }
  }
}

/**
 * Example: Multiple version support
 */
async function multipleVersionSupport() {
  // This demonstrates how you might handle different CLI versions
  // in a production environment

  async function processDatabase(cliVersion?: string) {
    const devtool = new FMDeveloperTool({
      version: cliVersion,
      defaultUsername: 'Admin',
      defaultPassword: 'admin',
    });

    const version = await devtool.getVersion();
    const commands = getAvailableCommands(version);

    console.log(`\n=== Processing with version ${version.raw} ===`);

    // Basic operations (should work on all versions)
    if (commands.includes('clone')) {
      console.log('✓ Clone available');
    }

    if (commands.includes('recover')) {
      console.log('✓ Recovery available');
    }

    // Advanced features
    if (commands.includes('uploadDatabases')) {
      console.log('✓ Server upload available');
    } else {
      console.log('✗ Server upload not available');
    }

    if (commands.includes('sortBySize')) {
      console.log('✓ Advanced size analysis available');
    } else {
      console.log('✗ Advanced size analysis not available');
    }
  }

  // Test with current version
  await processDatabase();

  // Test with specific version
  await processDatabase('22.0.4.427');
}

// Run examples
if (require.main === module) {
  console.log('=== FileMaker Developer Tool Version Examples ===\n');
  
  // Uncomment the example you want to run:
  // versionDetectionExample();
  // manualVersionExample();
  // checkAvailableCommandsExample();
  // handleVersionErrorExample();
  // skipVersionCheckExample();
  // featureDetectionPattern();
  // versionAwareWorkflow();
  // multipleVersionSupport();
}
