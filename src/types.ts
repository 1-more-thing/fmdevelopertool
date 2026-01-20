/**
 * Type definitions for FileMaker Developer Tool
 */

export type Platform = 'windows' | 'mac' | 'linux';

export type SizeUnit = 'bytes' | 'kb' | 'mb' | 'gb';

export type GenerateOption = 'rebuild' | 'datablocks' | 'asis';

export type RebuildIndexOption = 'now' | 'later' | 'false';

/**
 * Base parameters common to most commands
 */
export interface BaseParams {
  sourceFilename: string;
  username?: string;
  password?: string;
  encryptionKey?: string;
  targetFilename?: string;
  force?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for copy command
 */
export interface CopyParams extends BaseParams {}

/**
 * Parameters for clone command
 */
export interface CloneParams extends BaseParams {}

/**
 * Parameters for copyCompress command
 */
export interface CopyCompressParams extends BaseParams {}

/**
 * Parameters for copySelfContained command
 */
export interface CopySelfContainedParams extends BaseParams {}

/**
 * Parameters for saveAsXML command
 */
export interface SaveAsXMLParams extends BaseParams {
  includeDDRInfo?: boolean;
  pluginFolder?: string;
}

/**
 * Parameters for enableEncryption command
 */
export interface EnableEncryptionParams extends BaseParams {
  sharedID: string;
  passcode: string;
  passcodeHint?: string;
  keepOpenStorage?: boolean;
}

/**
 * Parameters for removeEncryption command
 */
export interface RemoveEncryptionParams extends BaseParams {}

/**
 * Parameters for removeAdminAccess command
 */
export interface RemoveAdminAccessParams {
  sourceFilename: string;
  targetFilename?: string;
  encryptionKey?: string;
  force?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for enableKiosk command
 */
export interface EnableKioskParams {
  sourceFilename: string;
  targetFilename?: string;
  encryptionKey?: string;
  force?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for recover command
 */
export interface RecoverParams {
  sourceFilename: string;
  targetFilename?: string;
  encryptionKey?: string;
  generate?: GenerateOption;
  rebuildIndex?: RebuildIndexOption;
  skipSchema?: boolean;
  skipStructure?: boolean;
  keepCaches?: boolean;
  bypass?: boolean;
  username?: string;
  password?: string;
  force?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for checkConsistency command
 */
export interface CheckConsistencyParams {
  sourceFilename: string;
  encryptionKey?: string;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for renameFiles command
 */
export interface RenameFilesParams {
  username?: string;
  password?: string;
  targetFolder: string;
  sourceFilelist: string[];
  encryptionKey?: string;
  regex: string;
  replaceText?: string;
  force?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Parameters for querySize command
 */
export interface QuerySizeParams extends BaseParams {
  targetTablename?: string;
  targetFieldname?: string;
  queryIndex?: boolean;
  excludeContainer?: boolean;
  sizeUnit?: SizeUnit;
}

/**
 * Parameters for sortBySize command
 */
export interface SortBySizeParams extends BaseParams {
  targetTablename: string;
  queryIndex?: boolean;
  quantity?: number;
  excludeContainer?: boolean;
  sizeUnit?: SizeUnit;
  csvFormat?: boolean;
}

/**
 * Parameters for resetFileUUID command
 */
export interface ResetFileUUIDParams extends BaseParams {}

/**
 * Parameters for uploadDatabases command
 */
export interface UploadDatabasesParams {
  hostName: string;
  hostUsername: string;
  hostPassword: string;
  databasePathlist: string[];
  encryptionKey?: string;
  targetFolder?: string;
  withoutRemoteContainer?: boolean;
  automaticallyOpenDbOff?: boolean;
  ignoreCertificate?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

/**
 * Callback function called when a process is spawned
 * @param pid - Process ID of the spawned process
 * @param command - The command being executed
 */
export type OnSpawnCallback = (pid: number, command: string) => void;

/**
 * Configuration for FMDeveloperTool
 */
export interface FMDeveloperToolConfig {
  /**
   * Path to the FMDeveloperTool executable
   * If not provided, defaults to platform-specific FileMaker Server installation path
   */
  cliPath?: string;

  /**
   * Default username for FileMaker files
   * @default 'Admin'
   */
  defaultUsername?: string;

  /**
   * Default password for FileMaker files
   * @default ''
   */
  defaultPassword?: string;

  /**
   * Enable verbose output by default
   * @default false
   */
  verbose?: boolean;

  /**
   * Enable quiet mode by default
   * @default false
   */
  quiet?: boolean;

  /**
   * Specify CLI version manually (format: "major.minor.update.build")
   * If not provided, version will be auto-detected on first use
   */
  version?: string;

  /**
   * Skip version checking for commands
   * Use with caution - may cause errors if command is not available
   * @default false
   */
  skipVersionCheck?: boolean;

  /**
   * Callback function called immediately when a process is spawned
   * Receives the PID and command name
   * Useful for tracking processes while they are running
   */
  onSpawn?: OnSpawnCallback;
}

/**
 * Result of a command execution
 */
export interface CommandResult {
  success: boolean;
  stdout: string;
  stderr: string;
  exitCode: number;
  pid?: number;
}
