# FileMaker Developer Tool Documentation

This directory contains documentation for different versions of the FileMaker Developer Tool CLI.

## Version Documentation Structure

Each version should have its own markdown file named with the version number:

```
documentation/FMDeveloperTool/
├── 22.0.4.427.md
├── 26.0.0.100.md  (future version)
└── ...
```

## Adding a New Version

When a new version of the FileMaker Developer Tool is released:

1. **Add Documentation File**
   
   Create a new markdown file with the version number as the filename:
   ```
   documentation/FMDeveloperTool/[major.minor.update.build].md
   ```

2. **Update Version Registry**
   
   Edit `src/version.ts` and add the new version to the `VERSION_REGISTRY`:

   ```typescript
   export const VERSION_REGISTRY: VersionFeatures[] = [
     {
       version: '23.0.0.100',  // New version
       commands: [
         'copy',
         'clone',
         // ... list all available commands for this version
         'newCommand',  // Add any new commands introduced
       ],
     },
     {
       version: '22.0.4.427',  // Previous version
       commands: [
         'copy',
         'clone',
         // ... existing commands
       ],
     },
   ];
   ```

3. **Update Type Definitions (if needed)**
   
   If new commands are added:
   
   a. Add the command name to `CommandName` type in `src/version.ts`:
   ```typescript
   export type CommandName =
     | 'copy'
     | 'clone'
     // ... existing commands
     | 'newCommand';  // Add new command
   ```

   b. Add parameter interface in `src/types.ts`:
   ```typescript
   export interface NewCommandParams {
     sourceFilename: string;
     // ... other parameters
   }
   ```

   c. Add method to `FMDeveloperTool` class in `src/index.ts`:
   ```typescript
   async newCommand(params: NewCommandParams): Promise<CommandResult> {
     await this.checkCommandAvailability('newCommand');
     // ... implementation
   }
   ```

4. **Rebuild the Library**
   ```bash
   npm run build
   ```

5. **Update README**
   
   Update the "Supported Versions" section in `README.md` to include the new version.

## Version Ordering

The version registry should be ordered from newest to oldest. This ensures the library uses the most appropriate feature set when detecting versions.

## Backward Compatibility

The library automatically handles backward compatibility:

- When a specific version is not found in the registry, it finds the closest older version
- Commands not available in older versions will throw `CommandNotAvailableError`
- Users can skip version checking with `skipVersionCheck: true` in configuration

## Example: Adding Version 23.0.0.100 with a New Command

Let's say version 23.0.0.100 adds a new `--optimize` command:

1. Create `documentation/FMDeveloperTool/23.0.0.100.md` with the documentation

2. Update `src/version.ts`:
```typescript
export type CommandName =
  | 'copy'
  // ... existing
  | 'optimize';  // NEW

export const VERSION_REGISTRY: VersionFeatures[] = [
  {
    version: '23.0.0.100',
    commands: [
      'copy', 'clone', /* ... all existing ... */, 'optimize'
    ],
  },
  {
    version: '22.0.4.427',
    commands: [
      'copy', 'clone', /* ... existing commands (no optimize) ... */
    ],
  },
];
```

3. Update `src/types.ts`:
```typescript
export interface OptimizeParams extends BaseParams {
  compressionLevel?: number;
}
```

4. Update `src/index.ts`:
```typescript
async optimize(params: OptimizeParams): Promise<CommandResult> {
  await this.checkCommandAvailability('optimize');
  
  const prepared = this.prepareBaseParams(params);
  const positionalArgs = [
    prepared.sourceFilename,
    prepared.username!,
    prepared.password!,
  ];

  const args = buildCommandArgs('--optimize', prepared, positionalArgs);
  return this.executeCommand(args);
}
```

5. Rebuild: `npm run build`

## Testing New Versions

After adding a new version, test:

1. Version detection works correctly
2. New commands execute properly
3. Backward compatibility is maintained (old versions still work)
4. Command availability checking works as expected

```typescript
// Test version detection
const devtool = new FMDeveloperTool({ version: '23.0.0.100' });
const version = await devtool.getVersion();
console.log(version.raw); // Should print "23.0.0.100"

// Test new command availability
const commands = getAvailableCommands(version);
console.log(commands.includes('optimize')); // Should be true

// Test backward compatibility
const oldDevtool = new FMDeveloperTool({ version: '22.0.4.427' });
const oldCommands = getAvailableCommands(await oldDevtool.getVersion());
console.log(oldCommands.includes('optimize')); // Should be false

// Test error handling
try {
  await oldDevtool.optimize({ sourceFilename: 'test.fmp12' });
} catch (error) {
  console.log(error instanceof CommandNotAvailableError); // Should be true
}
```

## Version Documentation Format

Each version documentation file should follow the standard FileMaker format:

- List all subcommands with descriptions
- Document all parameters and options
- Include examples
- Note any new features or deprecations

See `22.0.4.427.md` as a reference template.
