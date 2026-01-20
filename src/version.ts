/**
 * Version management for FileMaker Developer Tool
 */

export interface VersionInfo {
  major: number;
  minor: number;
  update: number;
  build: number;
  raw: string;
}

/**
 * Available commands by version
 */
export type CommandName =
  | 'copy'
  | 'clone'
  | 'copyCompress'
  | 'copySelfContained'
  | 'saveAsXML'
  | 'enableEncryption'
  | 'removeEncryption'
  | 'removeAdminAccess'
  | 'enableKiosk'
  | 'recover'
  | 'checkConsistency'
  | 'renameFiles'
  | 'querySize'
  | 'sortBySize'
  | 'resetFileUUID'
  | 'uploadDatabases'
  | 'version'
  | 'help';

/**
 * Version feature registry
 * Maps FileMaker versions to available commands
 */
export interface VersionFeatures {
  version: string;
  commands: CommandName[];
}

/**
 * Registry of supported versions and their features
 */
export const VERSION_REGISTRY: VersionFeatures[] = [
  {
    version: '22.0.4.427',
    commands: [
      'copy',
      'clone',
      'copyCompress',
      'copySelfContained',
      'saveAsXML',
      'enableEncryption',
      'removeEncryption',
      'removeAdminAccess',
      'enableKiosk',
      'recover',
      'checkConsistency',
      'renameFiles',
      'querySize',
      'sortBySize',
      'resetFileUUID',
      'uploadDatabases',
      'version',
      'help',
    ],
  },
  // Future versions can be added here
];

/**
 * Parse version string from CLI output
 * Expected format: "major.minor.update.build"
 */
export function parseVersion(versionString: string): VersionInfo {
  const match = versionString.match(/(\d+)\.(\d+)\.(\d+)\.(\d+)/);
  
  if (!match) {
    throw new Error(`Unable to parse version string: ${versionString}`);
  }

  return {
    major: parseInt(match[1], 10),
    minor: parseInt(match[2], 10),
    update: parseInt(match[3], 10),
    build: parseInt(match[4], 10),
    raw: `${match[1]}.${match[2]}.${match[3]}.${match[4]}`,
  };
}

/**
 * Compare two versions
 * Returns: -1 if v1 < v2, 0 if v1 === v2, 1 if v1 > v2
 */
export function compareVersions(v1: VersionInfo, v2: VersionInfo): number {
  if (v1.major !== v2.major) return v1.major - v2.major;
  if (v1.minor !== v2.minor) return v1.minor - v2.minor;
  if (v1.update !== v2.update) return v1.update - v2.update;
  return v1.build - v2.build;
}

/**
 * Get available commands for a specific version
 */
export function getAvailableCommands(version: VersionInfo): CommandName[] {
  // Find exact version match
  const exactMatch = VERSION_REGISTRY.find(
    (v) => v.version === version.raw
  );
  
  if (exactMatch) {
    return exactMatch.commands;
  }

  // If no exact match, find the closest lower version
  const sortedVersions = VERSION_REGISTRY.map((v) => ({
    ...v,
    parsed: parseVersion(v.version),
  })).sort((a, b) => compareVersions(b.parsed, a.parsed));

  for (const versionEntry of sortedVersions) {
    if (compareVersions(version, versionEntry.parsed) >= 0) {
      return versionEntry.commands;
    }
  }

  // If version is older than all known versions, return empty array
  return [];
}

/**
 * Check if a command is available for a specific version
 */
export function isCommandAvailable(
  version: VersionInfo,
  command: CommandName
): boolean {
  const availableCommands = getAvailableCommands(version);
  return availableCommands.includes(command);
}

/**
 * Get minimum required version for a command
 */
export function getMinimumVersionForCommand(command: CommandName): string | null {
  for (const versionEntry of VERSION_REGISTRY) {
    if (versionEntry.commands.includes(command)) {
      return versionEntry.version;
    }
  }
  return null;
}

/**
 * Error thrown when a command is not available in the current version
 */
export class CommandNotAvailableError extends Error {
  constructor(command: CommandName, currentVersion: string, minimumVersion?: string) {
    const message = minimumVersion
      ? `Command '${command}' is not available in version ${currentVersion}. Minimum required version: ${minimumVersion}`
      : `Command '${command}' is not available in version ${currentVersion}`;
    super(message);
    this.name = 'CommandNotAvailableError';
  }
}
