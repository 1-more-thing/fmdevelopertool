# FileMaker Developer Tool - Node.js Wrapper

A TypeScript/Node.js wrapper for the FileMaker Developer CLI tool. This library provides a convenient programmatic interface to interact with FileMaker databases from Node.js applications.

## Installation

```bash
npm install fmdevelopertool
```

## Features

- 🎯 **TypeScript support** - Full type definitions for all commands and parameters
- 🚀 **Cross-platform** - Automatically detects and uses the correct FileMaker Server installation path on Windows, macOS, and Linux
- 📦 **Promise-based API** - Modern async/await support
- 🔧 **Comprehensive** - Supports all FileMaker Developer Tool commands
- 🛡️ **Type-safe** - Catch errors at compile time with TypeScript

## Prerequisites

FileMaker Server must be installed on your system. The library will automatically detect the installation path based on your platform:

- **macOS**: `/Library/FileMaker Server/Database Server/bin/FMDeveloperTool`
- **Windows**: `C:\Program Files\FileMaker\FileMaker Server\Database Server\bin\FMDeveloperTool.exe`
- **Linux**: `/opt/FileMaker/FileMaker Server/Database Server/bin/FMDeveloperTool`

You can also specify a custom path if your installation differs.

## Quick Start

```typescript
import { FMDeveloperTool } from 'fmdevelopertool';

// Create an instance with default settings
const devtool = new FMDeveloperTool();

// Or with custom configuration
const devtool = new FMDeveloperTool({
  cliPath: '/custom/path/to/FMDeveloperTool',
  defaultUsername: 'Admin',
  defaultPassword: 'password123',
  verbose: true
});

// Use the tool
async function example() {
  // Clone a database
  const result = await devtool.clone({
    sourceFilename: '/path/to/source.fmp12',
    targetFilename: '/path/to/target.fmp12',
    encryptionKey: 'mykey'
  });

  if (result.success) {
    console.log('Clone successful!');
    console.log(result.stdout);
  } else {
    console.error('Clone failed:', result.stderr);
  }
}
```

## Configuration

```typescript
interface FMDeveloperToolConfig {
  // Path to the FMDeveloperTool executable
  // If not provided, defaults to platform-specific FileMaker Server installation path
  cliPath?: string;

  // Default username for FileMaker files (default: 'Admin')
  defaultUsername?: string;

  // Default password for FileMaker files (default: '')
  defaultPassword?: string;

  // Enable verbose output by default (default: false)
  verbose?: boolean;

  // Enable quiet mode by default (default: false)
  quiet?: boolean;
}
```

## Available Methods

### Basic Operations

#### `copy(params: CopyParams): Promise<CommandResult>`
Creates a copy of an FMP12 file with all data.

```typescript
await devtool.copy({
  sourceFilename: 'source.fmp12',
  username: 'admin',
  password: 'admin',
  targetFilename: 'copy.fmp12',
  encryptionKey: 'abc'
});
```

#### `clone(params: CloneParams): Promise<CommandResult>`
Creates a copy of an FMP12 file without data (schema only).

```typescript
await devtool.clone({
  sourceFilename: 'source.fmp12',
  targetFilename: 'clone.fmp12'
});
```

#### `copyCompress(params: CopyCompressParams): Promise<CommandResult>`
Creates a compressed copy of an FMP12 file with all data.

```typescript
await devtool.copyCompress({
  sourceFilename: 'source.fmp12',
  targetFilename: 'compressed.fmp12'
});
```

#### `copySelfContained(params: CopySelfContainedParams): Promise<CommandResult>`
Creates a self-contained copy with all container data embedded.

```typescript
await devtool.copySelfContained({
  sourceFilename: 'source.fmp12',
  targetFilename: 'selfcontained.fmp12'
});
```

### Export and Analysis

#### `saveAsXML(params: SaveAsXMLParams): Promise<CommandResult>`
Creates an XML representation of the schema, layouts, and scripts.

```typescript
await devtool.saveAsXML({
  sourceFilename: 'source.fmp12',
  targetFilename: 'output.xml',
  includeDDRInfo: true,
  pluginFolder: '/path/to/plugins'
});
```

#### `querySize(params: QuerySizeParams): Promise<CommandResult>`
Queries size information for tables or fields.

```typescript
await devtool.querySize({
  sourceFilename: 'source.fmp12',
  targetTablename: 'Product Details',
  sizeUnit: 'mb'
});
```

#### `sortBySize(params: SortBySizeParams): Promise<CommandResult>`
Returns fields sorted by size.

```typescript
await devtool.sortBySize({
  sourceFilename: 'source.fmp12',
  targetTablename: 'Product Details',
  quantity: 5,
  sizeUnit: 'mb',
  csvFormat: true
});
```

### Encryption

#### `enableEncryption(params: EnableEncryptionParams): Promise<CommandResult>`
Encrypts an FMP12 file.

```typescript
await devtool.enableEncryption({
  sourceFilename: 'source.fmp12',
  targetFilename: 'encrypted.fmp12',
  sharedID: '123',
  passcode: 'admin',
  passcodeHint: 'hint',
  keepOpenStorage: true
});
```

#### `removeEncryption(params: RemoveEncryptionParams): Promise<CommandResult>`
Decrypts an FMP12 file.

```typescript
await devtool.removeEncryption({
  sourceFilename: 'encrypted.fmp12',
  targetFilename: 'decrypted.fmp12',
  encryptionKey: 'abc'
});
```

### Recovery and Maintenance

#### `recover(params: RecoverParams): Promise<CommandResult>`
Recovers a damaged FMP12 file.

```typescript
await devtool.recover({
  sourceFilename: 'damaged.fmp12',
  targetFilename: 'recovered.fmp12',
  generate: 'rebuild',
  rebuildIndex: 'now',
  bypass: true,
  username: 'admin',
  password: 'admin'
});
```

#### `checkConsistency(params: CheckConsistencyParams): Promise<CommandResult>`
Performs consistency check on an FMP12 file.

```typescript
await devtool.checkConsistency({
  sourceFilename: 'source.fmp12',
  encryptionKey: 'abc'
});
```

### Security

#### `removeAdminAccess(params: RemoveAdminAccessParams): Promise<CommandResult>`
Removes Full Access privileges from an FMP12 file.

```typescript
await devtool.removeAdminAccess({
  sourceFilename: 'source.fmp12',
  targetFilename: 'no_admin.fmp12'
});
```

#### `enableKiosk(params: EnableKioskParams): Promise<CommandResult>`
Enables Kiosk mode in an FMP12 file.

```typescript
await devtool.enableKiosk({
  sourceFilename: 'source.fmp12',
  targetFilename: 'kiosk.fmp12'
});
```

### File Management

#### `renameFiles(params: RenameFilesParams): Promise<CommandResult>`
Renames multiple FMP12 files using regex.

```typescript
await devtool.renameFiles({
  targetFolder: '/target/folder',
  sourceFilelist: ['file1.fmp12', 'file2.fmp12'],
  regex: 'abc.123',
  replaceText: 'abc-123'
});
```

#### `resetFileUUID(params: ResetFileUUIDParams): Promise<CommandResult>`
Regenerates the unique ID of an FMP12 file.

```typescript
await devtool.resetFileUUID({
  sourceFilename: 'source.fmp12'
});
```

### Server Operations

#### `uploadDatabases(params: UploadDatabasesParams): Promise<CommandResult>`
Uploads databases to a FileMaker Server host.

```typescript
await devtool.uploadDatabases({
  hostName: 'myhost.example.com',
  hostUsername: 'admin',
  hostPassword: 'password',
  databasePathlist: ['db1.fmp12', 'db2.fmp12'],
  encryptionKey: 'abc',
  targetFolder: 'Secure/',
  withoutRemoteContainer: false,
  automaticallyOpenDbOff: false
});
```

### Utility Methods

#### `version(): Promise<CommandResult>`
Gets the version of the developer tool.

```typescript
const result = await devtool.version();
console.log(result.stdout);
```

#### `help(): Promise<CommandResult>`
Displays help information.

```typescript
const result = await devtool.help();
console.log(result.stdout);
```

## Command Result

All methods return a `CommandResult` object:

```typescript
interface CommandResult {
  success: boolean;    // true if exitCode === 0
  stdout: string;      // Standard output from the command
  stderr: string;      // Standard error from the command
  exitCode: number;    // Exit code from the process
}
```

## Complete Example

```typescript
import { FMDeveloperTool } from 'fmdevelopertool';

async function processDatabase() {
  const devtool = new FMDeveloperTool({
    defaultUsername: 'Admin',
    defaultPassword: 'admin123',
    verbose: true
  });

  try {
    // Check consistency first
    console.log('Checking consistency...');
    const checkResult = await devtool.checkConsistency({
      sourceFilename: '/path/to/database.fmp12',
      encryptionKey: 'mykey'
    });

    if (!checkResult.success) {
      console.log('Database has issues, recovering...');
      
      // Recover if needed
      const recoverResult = await devtool.recover({
        sourceFilename: '/path/to/database.fmp12',
        targetFilename: '/path/to/database_recovered.fmp12',
        encryptionKey: 'mykey',
        generate: 'rebuild',
        rebuildIndex: 'now'
      });

      if (!recoverResult.success) {
        throw new Error('Recovery failed: ' + recoverResult.stderr);
      }
    }

    // Create a clone for development
    console.log('Creating clone...');
    const cloneResult = await devtool.clone({
      sourceFilename: '/path/to/database.fmp12',
      targetFilename: '/path/to/database_dev.fmp12',
      encryptionKey: 'mykey'
    });

    if (cloneResult.success) {
      console.log('Clone created successfully!');
    }

    // Export schema to XML
    console.log('Exporting to XML...');
    const xmlResult = await devtool.saveAsXML({
      sourceFilename: '/path/to/database.fmp12',
      targetFilename: '/path/to/schema.xml',
      includeDDRInfo: true
    });

    console.log('All operations completed!');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

processDatabase();
```

## TypeScript Support

The library is written in TypeScript and includes comprehensive type definitions. All parameters and return types are fully typed for the best development experience.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues related to the FileMaker Developer Tool itself, please refer to the official FileMaker documentation.

For issues with this wrapper library, please open an issue on GitHub.
