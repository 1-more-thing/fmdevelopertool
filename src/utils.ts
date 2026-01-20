import * as os from 'os';
import * as path from 'path';

/**
 * Platform type
 */
export type Platform = 'windows' | 'mac' | 'linux';

/**
 * Get the current platform
 */
export function getPlatform(): Platform {
  const platform = os.platform();
  if (platform === 'darwin') return 'mac';
  if (platform === 'win32') return 'windows';
  return 'linux';
}

/**
 * Get the default CLI path based on the platform
 */
export function getDefaultCliPath(platform?: Platform): string {
  const currentPlatform = platform || getPlatform();

  switch (currentPlatform) {
    case 'windows':
      return 'C:\\Program Files\\FileMaker\\FileMaker Server\\Database Server\\bin\\FMDeveloperTool.exe';
    case 'mac':
      return '/Library/FileMaker Server/Database Server/bin/FMDeveloperTool';
    case 'linux':
      return '/opt/FileMaker/FileMaker Server/Database Server/bin/FMDeveloperTool';
    default:
      throw new Error(`Unsupported platform: ${currentPlatform}`);
  }
}

/**
 * Build command arguments from parameters
 */
export function buildCommandArgs(
  subcommand: string,
  params: Record<string, any>,
  positionalArgs: string[] = []
): string[] {
  const args: string[] = [subcommand];

  // Add positional arguments first
  args.push(...positionalArgs);

  // Add flag-based arguments
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;

    // Skip positional parameters that were already added
    if (positionalArgs.includes(String(value))) continue;

    // Handle boolean flags
    if (typeof value === 'boolean') {
      if (value) {
        args.push(camelToKebab(key));
      }
      continue;
    }

    // Handle array values
    if (Array.isArray(value)) {
      args.push(camelToKebab(key));
      args.push(...value.map(String));
      continue;
    }

    // Handle regular values
    args.push(camelToKebab(key));
    args.push(String(value));
  }

  return args;
}

/**
 * Convert camelCase to kebab-case for CLI arguments
 */
function camelToKebab(str: string): string {
  // Handle special mappings
  const mappings: Record<string, string> = {
    sourceFilename: '<source>',
    targetFilename: '-target_filename',
    encryptionKey: '-encryption_key',
    username: '-username',
    password: '-password',
    force: '-force',
    verbose: '-verbose',
    quiet: '-quiet',
    includeDDRInfo: '-include_ddrinfo',
    pluginFolder: '-plugin_folder',
    sharedID: '-sharedID',
    passcode: '-passcode',
    passcodeHint: '-passcode_hint',
    keepOpenStorage: '-keep_open_storage',
    generate: '-generate',
    rebuildIndex: '-rebuildIndex',
    skipSchema: '-skipSchema',
    skipStructure: '-skipStructure',
    keepCaches: '-keepCaches',
    bypass: '-bypass',
    targetFolder: '-target_folder',
    sourceFilelist: '-source_filelist',
    regex: '-regex',
    replaceText: '-replace_text',
    targetTablename: '-target_tablename',
    targetFieldname: '-target_fieldname',
    queryIndex: '-query_index',
    excludeContainer: '-exclude_container',
    sizeUnit: '-size_unit',
    quantity: '-quantity',
    csvFormat: '-csv_format',
    hostName: '<host>',
    hostUsername: '<hostuser>',
    hostPassword: '<hostpass>',
    databasePathlist: '-database_pathlist',
    withoutRemoteContainer: '-without_remote_container',
    automaticallyOpenDbOff: '-automatically_open_db_off',
    ignoreCertificate: '-ignore_certificate',
  };

  return mappings[str] || `-${str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)}`;
}

/**
 * Quote a string if it contains spaces
 */
export function quoteIfNeeded(str: string): string {
  return str.includes(' ') ? `"${str}"` : str;
}
