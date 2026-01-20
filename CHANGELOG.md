# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `onSpawn` callback in configuration - called immediately when a process is spawned, receives PID and command name
- Real-time process tracking capability via `onSpawn` callback
- Process ID (PID) exposure in `CommandResult` - available after command completes
- Process monitoring examples in `examples/usage.ts`:
  - `processMonitoringExample()` - Track PIDs in real-time
  - `realTimeProcessTracking()` - Complete process lifecycle tracking

### Changed
- `CommandResult` interface now includes optional `pid?: number` property
- `FMDeveloperToolConfig` now supports `onSpawn?: OnSpawnCallback` for immediate PID access
- Command execution now calls `onSpawn` callback immediately after spawning process

## [1.0.0] - 2026-01-20

### Added
- Initial release of the FileMaker Developer Tool TypeScript wrapper
- Support for all FileMaker Developer Tool CLI commands:
  - copy, clone, copyCompress, copySelfContained
  - saveAsXML
  - enableEncryption, removeEncryption
  - removeAdminAccess, enableKiosk
  - recover, checkConsistency
  - renameFiles
  - querySize, sortBySize
  - resetFileUUID
  - uploadDatabases
- Automatic CLI version detection
- Version-specific feature checking
- Cross-platform support (Windows, macOS, Linux)
- TypeScript type definitions for all commands
- Promise-based async/await API
- Comprehensive error handling with `CommandNotAvailableError`
- Configuration options for:
  - Custom CLI path
  - Default credentials
  - Verbose/quiet modes
  - Manual version specification
  - Version check skipping
- Version registry system for managing feature availability
- Support for FileMaker Developer Tool version 22.0.4.427
- Extensive documentation with examples
- Version management utilities:
  - `getVersion()` - Detect CLI version
  - `getAvailableCommands()` - List commands for a version
  - `isCommandAvailable()` - Check command availability
  - `compareVersions()` - Compare version numbers

### Features
- Automatic detection of FileMaker Server installation path
- Command availability validation before execution
- Backward compatibility handling
- Extensible version registry for future versions
- Feature detection pattern support

## [Unreleased]

### Planned
- Unit tests
- Integration tests
- CI/CD pipeline
- Additional CLI versions support
- Command execution timeout options
- Progress callbacks for long-running operations
- Batch operation support
