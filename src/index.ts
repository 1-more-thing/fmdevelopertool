import { spawn } from 'child_process';
import {
  FMDeveloperToolConfig,
  BaseParams,
  CopyParams,
  CloneParams,
  CopyCompressParams,
  CopySelfContainedParams,
  SaveAsXMLParams,
  EnableEncryptionParams,
  RemoveEncryptionParams,
  RemoveAdminAccessParams,
  EnableKioskParams,
  RecoverParams,
  CheckConsistencyParams,
  RenameFilesParams,
  QuerySizeParams,
  SortBySizeParams,
  ResetFileUUIDParams,
  UploadDatabasesParams,
  CommandResult,
} from './types';
import { getDefaultCliPath, buildCommandArgs } from './utils';
import {
  VersionInfo,
  CommandName,
  parseVersion,
  isCommandAvailable,
  getMinimumVersionForCommand,
  CommandNotAvailableError,
} from './version';

/**
 * Main class for interacting with FileMaker Developer Tool
 */
export class FMDeveloperTool {
  private cliPath: string;
  private defaultUsername: string;
  private defaultPassword: string;
  private verbose: boolean;
  private quiet: boolean;
  private versionInfo: VersionInfo | null = null;
  private skipVersionCheck: boolean;
  private onSpawnCallback?: (pid: number, command: string) => void;

  /**
   * Create a new instance of FMDeveloperTool
   * @param config Configuration options
   */
  constructor(config: FMDeveloperToolConfig = {}) {
    this.cliPath = config.cliPath || getDefaultCliPath();
    this.defaultUsername = config.defaultUsername || 'Admin';
    this.defaultPassword = config.defaultPassword || '';
    this.verbose = config.verbose || false;
    this.quiet = config.quiet || false;
    this.skipVersionCheck = config.skipVersionCheck || false;
    this.onSpawnCallback = config.onSpawn;

    // Parse version if provided
    if (config.version) {
      try {
        this.versionInfo = parseVersion(config.version);
      } catch (error) {
        throw new Error(`Invalid version format: ${config.version}. Expected format: "major.minor.update.build"`);
      }
    }
  }

  /**
   * Get the version information of the CLI tool
   * Automatically detects version on first call if not provided in config
   */
  async getVersion(): Promise<VersionInfo> {
    if (this.versionInfo) {
      return this.versionInfo;
    }

    const result = await this.executeCommand(['--version']);
    if (!result.success) {
      throw new Error(`Failed to get CLI version: ${result.stderr}`);
    }

    this.versionInfo = parseVersion(result.stdout.trim());
    return this.versionInfo;
  }

  /**
   * Check if a command is available in the current version
   * @private
   */
  private async checkCommandAvailability(command: CommandName): Promise<void> {
    if (this.skipVersionCheck) {
      return;
    }

    const version = await this.getVersion();
    
    if (!isCommandAvailable(version, command)) {
      const minVersion = getMinimumVersionForCommand(command);
      throw new CommandNotAvailableError(command, version.raw, minVersion || undefined);
    }
  }

  /**
   * Execute a command with the CLI tool
   * @private
   */
  private async executeCommand(args: string[]): Promise<CommandResult> {
    return new Promise((resolve, reject) => {
      const child = spawn(this.cliPath, args);
      const pid = child.pid;
      let stdout = '';
      let stderr = '';

      // Call onSpawn callback immediately after process is spawned
      if (this.onSpawnCallback && pid !== undefined) {
        const commandName = args[0] || 'unknown';
        this.onSpawnCallback(pid, commandName);
      }

      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      child.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      child.on('error', (error) => {
        reject(error);
      });

      child.on('close', (exitCode) => {
        resolve({
          success: exitCode === 0,
          stdout,
          stderr,
          exitCode: exitCode || 0,
          pid,
        });
      });
    });
  }

  /**
   * Prepare base parameters with defaults
   * @private
   */
  private prepareBaseParams(params: BaseParams): BaseParams {
    return {
      ...params,
      username: params.username || this.defaultUsername,
      password: params.password || this.defaultPassword,
      verbose: params.verbose !== undefined ? params.verbose : this.verbose,
      quiet: params.quiet !== undefined ? params.quiet : this.quiet,
    };
  }

  /**
   * Get the version of the developer tool
   */
  async version(): Promise<CommandResult> {
    return this.executeCommand(['--version']);
  }

  /**
   * Display help
   */
  async help(): Promise<CommandResult> {
    return this.executeCommand(['--help']);
  }

  /**
   * Creates a copy of an FMP12 file with all data
   */
  async copy(params: CopyParams): Promise<CommandResult> {
    await this.checkCommandAvailability('copy');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--copy', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Creates a clone of an FMP12 file without data
   */
  async clone(params: CloneParams): Promise<CommandResult> {
    await this.checkCommandAvailability('clone');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--clone', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Creates a compressed copy of an FMP12 file
   */
  async copyCompress(params: CopyCompressParams): Promise<CommandResult> {
    await this.checkCommandAvailability('copyCompress');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--copyCompress', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Creates a self-contained copy of an FMP12 file
   */
  async copySelfContained(params: CopySelfContainedParams): Promise<CommandResult> {
    await this.checkCommandAvailability('copySelfContained');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--copySelfContained', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Creates an XML representation of the schema, layouts, and scripts
   */
  async saveAsXML(params: SaveAsXMLParams): Promise<CommandResult> {
    await this.checkCommandAvailability('saveAsXML');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--saveAsXML', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Encrypts an FMP12 file
   */
  async enableEncryption(params: EnableEncryptionParams): Promise<CommandResult> {
    await this.checkCommandAvailability('enableEncryption');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--enableEncryption', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Decrypts an FMP12 file
   */
  async removeEncryption(params: RemoveEncryptionParams): Promise<CommandResult> {
    await this.checkCommandAvailability('removeEncryption');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--removeEncryption', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Removes Full Access privileges from an FMP12 file
   */
  async removeAdminAccess(params: RemoveAdminAccessParams): Promise<CommandResult> {
    await this.checkCommandAvailability('removeAdminAccess');
    
    const positionalArgs = [params.sourceFilename];
    const args = buildCommandArgs('--removeAdminAccess', params, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Enables Kiosk mode in an FMP12 file
   */
  async enableKiosk(params: EnableKioskParams): Promise<CommandResult> {
    await this.checkCommandAvailability('enableKiosk');
    
    const positionalArgs = [params.sourceFilename];
    const args = buildCommandArgs('--enableKiosk', params, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Recovers an FMP12 file
   */
  async recover(params: RecoverParams): Promise<CommandResult> {
    await this.checkCommandAvailability('recover');
    
    const positionalArgs = [params.sourceFilename];
    const args = buildCommandArgs('--recover', params, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Performs consistency check on an FMP12 file
   */
  async checkConsistency(params: CheckConsistencyParams): Promise<CommandResult> {
    await this.checkCommandAvailability('checkConsistency');
    
    const positionalArgs = [params.sourceFilename];
    const args = buildCommandArgs('--checkConsistency', params, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Renames multiple FMP12 files
   */
  async renameFiles(params: RenameFilesParams): Promise<CommandResult> {
    await this.checkCommandAvailability('renameFiles');
    
    const prepared = {
      ...params,
      username: params.username || this.defaultUsername,
      password: params.password || this.defaultPassword,
    };
    const positionalArgs = [prepared.username!, prepared.password!];
    const args = buildCommandArgs('--renameFiles', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Queries an FMP12 file for size information
   */
  async querySize(params: QuerySizeParams): Promise<CommandResult> {
    await this.checkCommandAvailability('querySize');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--querySize', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Returns a list of sizes sorted largest to smallest
   */
  async sortBySize(params: SortBySizeParams): Promise<CommandResult> {
    await this.checkCommandAvailability('sortBySize');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--sortBySize', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Regenerates the unique ID of an FMP12 file
   */
  async resetFileUUID(params: ResetFileUUIDParams): Promise<CommandResult> {
    await this.checkCommandAvailability('resetFileUUID');
    
    const prepared = this.prepareBaseParams(params);
    const positionalArgs = [
      prepared.sourceFilename,
      prepared.username!,
      prepared.password!,
    ];

    const args = buildCommandArgs('--resetFileUUID', prepared, positionalArgs);
    return this.executeCommand(args);
  }

  /**
   * Uploads one or more FMP12 files to a FileMaker Server host
   */
  async uploadDatabases(params: UploadDatabasesParams): Promise<CommandResult> {
    await this.checkCommandAvailability('uploadDatabases');
    
    const positionalArgs = [
      params.hostName,
      params.hostUsername,
      params.hostPassword,
    ];

    const args = buildCommandArgs('--uploadDatabases', params, positionalArgs);
    return this.executeCommand(args);
  }
}

// Export version-related utilities
export {
  VersionInfo,
  CommandName,
  VersionFeatures,
  VERSION_REGISTRY,
  parseVersion,
  compareVersions,
  getAvailableCommands,
  isCommandAvailable,
  getMinimumVersionForCommand,
  CommandNotAvailableError,
} from './version';

// Export types
export * from './types';
