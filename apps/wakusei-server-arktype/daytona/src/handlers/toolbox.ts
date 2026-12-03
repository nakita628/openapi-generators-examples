import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommandSchema,
  CompletionContextSchema,
  CompletionListSchema,
  CompressedScreenshotResponseSchema,
  ComputerUseStartResponseSchema,
  ComputerUseStatusResponseSchema,
  ComputerUseStopResponseSchema,
  DisplayInfoResponseSchema,
  ExecuteResponseSchema,
  FileInfoSchema,
  GitCommitInfoSchema,
  GitCommitResponseSchema,
  GitStatusSchema,
  ListBranchResponseSchema,
  LspSymbolSchema,
  MatchSchema,
  MouseClickResponseSchema,
  MouseDragResponseSchema,
  MouseMoveResponseSchema,
  MousePositionSchema,
  MouseScrollResponseSchema,
  PositionSchema,
  ProcessErrorsResponseSchema,
  ProcessLogsResponseSchema,
  ProcessRestartResponseSchema,
  ProcessStatusResponseSchema,
  ProjectDirResponseSchema,
  PtyCreateResponseSchema,
  PtyListResponseSchema,
  PtySessionInfoSchema,
  RegionScreenshotResponseSchema,
  ReplaceResultSchema,
  ScreenshotResponseSchema,
  SearchFilesResponseSchema,
  SessionExecuteResponseSchema,
  SessionSchema,
  UserHomeDirResponseSchema,
  WindowsResponseSchema,
  WorkDirResponseSchema,
} from '../components'

export const getToolboxSandboxIdToolboxProjectDir = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/project-dir',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get sandbox project dir',
    deprecated: true,
    successDescription: 'Project directory retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(ProjectDirResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxUserHomeDir = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/user-home-dir',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get sandbox user home dir',
    deprecated: true,
    successDescription: 'User home directory retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(UserHomeDirResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxWorkDir = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/work-dir',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get sandbox work-dir',
    deprecated: true,
    successDescription: 'Work-dir retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(WorkDirResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxFiles = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/files',
    tags: ['toolbox'],
    summary: '[DEPRECATED] List files',
    deprecated: true,
    successDescription: 'Files listed successfully',
  })
  .input(type({ sandboxId: type('string'), 'path?': type('string') }))
  .output(type(FileInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolboxSandboxIdToolboxFiles = os
  .route({
    method: 'DELETE',
    path: '/toolbox/{sandboxId}/toolbox/files',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Delete file',
    description: 'Delete file inside sandbox',
    deprecated: true,
    successDescription: 'File deleted successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      path: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxFilesDownload = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/files/download',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Download file',
    description: 'Download file from sandbox',
    deprecated: true,
    successDescription: 'File downloaded successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesBulkDownload = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/bulk-download',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Download multiple files',
    description: 'Streams back a multipart/form-data bundle of the requested paths',
    deprecated: true,
    successDescription: 'A multipart/form-data response with each file as a part',
  })
  .input(
    type({
      sandboxId: type('string'),
      paths: type('string[]').describe('List of remote file paths to download'),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxFilesFind = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/files/find',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Search for text/pattern in files',
    description: 'Search for text/pattern inside sandbox files',
    deprecated: true,
    successDescription: 'Search completed successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), pattern: type('string') }))
  .output(type(MatchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesFolder = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/folder',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Create folder',
    description: 'Create folder inside sandbox',
    deprecated: true,
    successDescription: 'Folder created successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), mode: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxFilesInfo = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/files/info',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get file info',
    description: 'Get file info inside sandbox',
    deprecated: true,
    successDescription: 'File info retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .output(FileInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesMove = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/move',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Move file',
    description: 'Move file inside sandbox',
    deprecated: true,
    successDescription: 'File moved successfully',
  })
  .input(type({ sandboxId: type('string'), source: type('string'), destination: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesPermissions = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/permissions',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Set file permissions',
    description: 'Set file owner/group/permissions inside sandbox',
    deprecated: true,
    successDescription: 'File permissions updated successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      path: type('string'),
      'owner?': type('string'),
      'group?': type('string'),
      'mode?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesReplace = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/replace',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Replace in files',
    description: 'Replace text/pattern in multiple files inside sandbox',
    deprecated: true,
    successDescription: 'Text replaced successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      files: type('string[]'),
      pattern: type('string'),
      newValue: type('string'),
    }),
  )
  .output(type(ReplaceResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxFilesSearch = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/files/search',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Search files',
    description: 'Search for files inside sandbox',
    deprecated: true,
    successDescription: 'Search completed successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), pattern: type('string') }))
  .output(SearchFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesUpload = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/upload',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Upload file',
    description: 'Upload file inside sandbox',
    deprecated: true,
    successDescription: 'File uploaded successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxFilesBulkUpload = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/files/bulk-upload',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Upload multiple files',
    description: 'Upload multiple files inside sandbox',
    deprecated: true,
    successDescription: 'Files uploaded successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitAdd = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/add',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Add files',
    description: 'Add files to git commit',
    deprecated: true,
    successDescription: 'Files added to git successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      path: type('string'),
      files: type('string[]').describe('files to add (use . for all files)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxGitBranches = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/git/branches',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get branch list',
    description: 'Get branch list from git repository',
    deprecated: true,
    successDescription: 'Branch list retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .output(ListBranchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitBranches = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/branches',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Create branch',
    description: 'Create branch on git repository',
    deprecated: true,
    successDescription: 'Branch created successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolboxSandboxIdToolboxGitBranches = os
  .route({
    method: 'DELETE',
    path: '/toolbox/{sandboxId}/toolbox/git/branches',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Delete branch',
    description: 'Delete branch on git repository',
    deprecated: true,
    successDescription: 'Branch deleted successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitClone = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/clone',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Clone repository',
    description: 'Clone git repository',
    deprecated: true,
    successDescription: 'Repository cloned successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      url: type('string'),
      path: type('string'),
      'username?': type('string'),
      'password?': type('string'),
      'branch?': type('string'),
      'commit_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitCommit = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/commit',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Commit changes',
    description: 'Commit changes to git repository',
    deprecated: true,
    successDescription: 'Changes committed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      path: type('string'),
      message: type('string'),
      author: type('string'),
      email: type('string'),
      'allow_empty?': type('boolean').describe(
        'Allow creating an empty commit when no changes are staged',
      ),
    }),
  )
  .output(GitCommitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxGitHistory = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/git/history',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get commit history',
    description: 'Get commit history from git repository',
    deprecated: true,
    successDescription: 'Commit history retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .output(type(GitCommitInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitPull = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/pull',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Pull changes',
    description: 'Pull changes from remote',
    deprecated: true,
    successDescription: 'Changes pulled successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      path: type('string'),
      'username?': type('string'),
      'password?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitPush = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/push',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Push changes',
    description: 'Push changes to remote',
    deprecated: true,
    successDescription: 'Changes pushed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      path: type('string'),
      'username?': type('string'),
      'password?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxGitCheckout = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/git/checkout',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Checkout branch',
    description: 'Checkout branch or commit in git repository',
    deprecated: true,
    successDescription: 'Branch checked out successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string'), branch: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxGitStatus = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/git/status',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get git status',
    description: 'Get status from git repository',
    deprecated: true,
    successDescription: 'Git status retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), path: type('string') }))
  .output(GitStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxProcessExecute = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/process/execute',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Execute command',
    description: 'Execute command synchronously inside sandbox',
    deprecated: true,
    successDescription: 'Command executed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      command: type('string'),
      'cwd?': type('string').describe('Current working directory'),
      'timeout?': type('number').describe('Timeout in seconds, defaults to 10 seconds'),
    }),
  )
  .output(ExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessSession = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/session',
    tags: ['toolbox'],
    summary: '[DEPRECATED] List sessions',
    description: 'List all active sessions in the sandbox',
    deprecated: true,
    successDescription: 'Sessions retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(type(SessionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxProcessSession = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/process/session',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Create session',
    description: 'Create a new session in the sandbox',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      sessionId: type('string').describe('The ID of the session'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessSessionSessionId = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get session',
    description: 'Get session by ID',
    deprecated: true,
    successDescription: 'Session retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), sessionId: type('string') }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolboxSandboxIdToolboxProcessSessionSessionId = os
  .route({
    method: 'DELETE',
    path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Delete session',
    description: 'Delete a specific session',
    deprecated: true,
    successDescription: 'Session deleted successfully',
  })
  .input(type({ sandboxId: type('string'), sessionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxProcessSessionSessionIdExec = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/exec',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Execute command in session',
    description: 'Execute a command in a specific session',
    deprecated: true,
    successDescription: 'Command executed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      sessionId: type('string'),
      command: type('string').describe('The command to execute'),
      'runAsync?': type('boolean').describe('Whether to execute the command asynchronously'),
      'async?': type('boolean').describe(
        'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
      ),
    }),
  )
  .output(SessionExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get session command',
    description: 'Get session command by ID',
    deprecated: true,
    successDescription: 'Session command retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), sessionId: type('string'), commandId: type('string') }))
  .output(CommandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}/logs',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get command logs',
    description: 'Get logs for a specific command in a session',
    deprecated: true,
    successDescription: 'Command log stream marked with stdout and stderr prefixes',
  })
  .input(
    type({
      sandboxId: type('string'),
      sessionId: type('string'),
      commandId: type('string'),
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessPty = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/pty',
    tags: ['toolbox'],
    summary: '[DEPRECATED] List PTY sessions',
    description: 'List all active PTY sessions in the sandbox',
    deprecated: true,
    successDescription: 'PTY sessions retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(PtyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxProcessPty = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/process/pty',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Create PTY session',
    description: 'Create a new PTY session in the sandbox',
    deprecated: true,
    successStatus: 201,
    successDescription: 'PTY session created successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      id: type('string').describe('The unique identifier for the PTY session'),
      'cwd?': type('string').describe(
        "Starting directory for the PTY session, defaults to the sandbox's working directory",
      ),
      'envs?': type({}).describe('Environment variables for the PTY session'),
      'cols?': type('number').describe('Number of terminal columns'),
      'rows?': type('number').describe('Number of terminal rows'),
      'lazyStart?': type('boolean').describe(
        'Whether to start the PTY session lazily (only start when first client connects)',
      ),
    }),
  )
  .output(PtyCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxProcessPtySessionId = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get PTY session',
    description: 'Get PTY session information by ID',
    deprecated: true,
    successDescription: 'PTY session retrieved successfully',
  })
  .input(type({ sandboxId: type('string'), sessionId: type('string') }))
  .output(PtySessionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolboxSandboxIdToolboxProcessPtySessionId = os
  .route({
    method: 'DELETE',
    path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Delete PTY session',
    description: 'Delete a PTY session and terminate the associated process',
    deprecated: true,
    successDescription: 'PTY session deleted successfully',
  })
  .input(type({ sandboxId: type('string'), sessionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxProcessPtySessionIdResize = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}/resize',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Resize PTY session',
    description: 'Resize a PTY session',
    deprecated: true,
    successDescription: 'PTY session resized successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      sessionId: type('string'),
      cols: type('number').describe('Number of terminal columns'),
      rows: type('number').describe('Number of terminal rows'),
    }),
  )
  .output(PtySessionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxLspCompletions = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/lsp/completions',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get Lsp Completions',
    description:
      'The Completion request is sent from the client to the server to compute completion items at a given cursor position.',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string').describe('Language identifier'),
      pathToProject: type('string').describe('Path to the project'),
      uri: type('string').describe('Document URI'),
      position: PositionSchema,
      'context?': CompletionContextSchema,
    }),
  )
  .output(CompletionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxLspDidClose = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/lsp/did-close',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Call Lsp DidClose',
    description:
      'The document close notification is sent from the client to the server when the document got closed in the client.',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string').describe('Language identifier'),
      pathToProject: type('string').describe('Path to the project'),
      uri: type('string').describe('Document URI'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxLspDidOpen = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/lsp/did-open',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Call Lsp DidOpen',
    description:
      'The document open notification is sent from the client to the server to signal newly opened text documents.',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string').describe('Language identifier'),
      pathToProject: type('string').describe('Path to the project'),
      uri: type('string').describe('Document URI'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxLspDocumentSymbols = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/lsp/document-symbols',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Call Lsp DocumentSymbols',
    description: 'The document symbol request is sent from the client to the server.',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string'),
      pathToProject: type('string'),
      uri: type('string'),
    }),
  )
  .output(type(LspSymbolSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxLspStart = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/lsp/start',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Start Lsp server',
    description: 'Start Lsp server process inside sandbox project',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string').describe('Language identifier'),
      pathToProject: type('string').describe('Path to the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxLspStop = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/lsp/stop',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Stop Lsp server',
    description: 'Stop Lsp server process inside sandbox project',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string').describe('Language identifier'),
      pathToProject: type('string').describe('Path to the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxLspWorkspaceSymbols = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/lsp/workspace-symbols',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Call Lsp WorkspaceSymbols',
    description:
      'The workspace symbol request is sent from the client to the server to list project-wide symbols matching the query string.',
    deprecated: true,
  })
  .input(
    type({
      sandboxId: type('string'),
      languageId: type('string'),
      pathToProject: type('string'),
      query: type('string'),
    }),
  )
  .output(type(LspSymbolSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseStart = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/start',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Start computer use processes',
    description: 'Start all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
    deprecated: true,
    successDescription: 'Computer use processes started successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(ComputerUseStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseStop = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/stop',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Stop computer use processes',
    description: 'Stop all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
    deprecated: true,
    successDescription: 'Computer use processes stopped successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(ComputerUseStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseStatus = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/status',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get computer use status',
    description: 'Get status of all VNC desktop processes',
    deprecated: true,
    successDescription: 'Computer use status retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(ComputerUseStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/status',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get process status',
    description: 'Get status of a specific VNC process',
    deprecated: true,
    successDescription: 'Process status retrieved successfully',
  })
  .input(type({ processName: type('string'), sandboxId: type('string') }))
  .output(ProcessStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/restart',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Restart process',
    description: 'Restart a specific VNC process',
    deprecated: true,
    successDescription: 'Process restarted successfully',
  })
  .input(type({ processName: type('string'), sandboxId: type('string') }))
  .output(ProcessRestartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/logs',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get process logs',
    description: 'Get logs for a specific VNC process',
    deprecated: true,
    successDescription: 'Process logs retrieved successfully',
  })
  .input(type({ processName: type('string'), sandboxId: type('string') }))
  .output(ProcessLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/errors',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get process errors',
    description: 'Get error logs for a specific VNC process',
    deprecated: true,
    successDescription: 'Process errors retrieved successfully',
  })
  .input(type({ processName: type('string'), sandboxId: type('string') }))
  .output(ProcessErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseMousePosition = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/position',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get mouse position',
    description: 'Get current mouse cursor position',
    deprecated: true,
    successDescription: 'Mouse position retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(MousePositionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseMouseMove = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/move',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Move mouse',
    description: 'Move mouse cursor to specified coordinates',
    deprecated: true,
    successDescription: 'Mouse moved successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      x: type('number').describe('The target X coordinate to move the mouse cursor to'),
      y: type('number').describe('The target Y coordinate to move the mouse cursor to'),
    }),
  )
  .output(MouseMoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseMouseClick = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/click',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Click mouse',
    description: 'Click mouse at specified coordinates',
    deprecated: true,
    successDescription: 'Mouse clicked successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      x: type('number').describe('The X coordinate where to perform the mouse click'),
      y: type('number').describe('The Y coordinate where to perform the mouse click'),
      'button?': type('string').describe(
        'The mouse button to click (left, right, middle). Defaults to left',
      ),
      'double?': type('boolean').describe(
        'Whether to perform a double-click instead of a single click',
      ),
    }),
  )
  .output(MouseClickResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseMouseDrag = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/drag',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Drag mouse',
    description: 'Drag mouse from start to end coordinates',
    deprecated: true,
    successDescription: 'Mouse dragged successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      startX: type('number').describe('The starting X coordinate for the drag operation'),
      startY: type('number').describe('The starting Y coordinate for the drag operation'),
      endX: type('number').describe('The ending X coordinate for the drag operation'),
      endY: type('number').describe('The ending Y coordinate for the drag operation'),
      'button?': type('string').describe(
        'The mouse button to use for dragging (left, right, middle). Defaults to left',
      ),
    }),
  )
  .output(MouseDragResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseMouseScroll = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/scroll',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Scroll mouse',
    description: 'Scroll mouse at specified coordinates',
    deprecated: true,
    successDescription: 'Mouse scrolled successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      x: type('number').describe('The X coordinate where to perform the scroll operation'),
      y: type('number').describe('The Y coordinate where to perform the scroll operation'),
      direction: type('string').describe('The scroll direction (up, down)'),
      'amount?': type('number').describe('The number of scroll units to scroll. Defaults to 1'),
    }),
  )
  .output(MouseScrollResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseKeyboardType = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/type',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Type text',
    description: 'Type text using keyboard',
    deprecated: true,
    successDescription: 'Text typed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      text: type('string').describe('The text to type using the keyboard'),
      'delay?': type('number').describe('Delay in milliseconds between keystrokes. Defaults to 0'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseKeyboardKey = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/key',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Press key',
    description: 'Press a key with optional modifiers',
    deprecated: true,
    successDescription: 'Key pressed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      key: type('string').describe('The key to press (e.g., a, b, c, enter, space, etc.)'),
      'modifiers?': type('string[]').describe(
        'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolboxSandboxIdToolboxComputeruseKeyboardHotkey = os
  .route({
    method: 'POST',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/hotkey',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Press hotkey',
    description: 'Press a hotkey combination',
    deprecated: true,
    successDescription: 'Hotkey pressed successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      keys: type('string').describe(
        'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseScreenshot = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Take screenshot',
    description: 'Take a screenshot of the entire screen',
    deprecated: true,
    successDescription: 'Screenshot taken successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegion = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Take region screenshot',
    description: 'Take a screenshot of a specific region',
    deprecated: true,
    successDescription: 'Region screenshot taken successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      height: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      width: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      x: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(RegionScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseScreenshotCompressed = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/compressed',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Take compressed screenshot',
    description: 'Take a compressed screenshot with format, quality, and scale options',
    deprecated: true,
    successDescription: 'Compressed screenshot taken successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      'scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'format?': type('string'),
      'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CompressedScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region/compressed',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Take compressed region screenshot',
    description: 'Take a compressed screenshot of a specific region',
    deprecated: true,
    successDescription: 'Compressed region screenshot taken successfully',
  })
  .input(
    type({
      sandboxId: type('string'),
      'scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'format?': type('string'),
      'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      height: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      width: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      x: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(CompressedScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseDisplayInfo = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/display/info',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get display info',
    description: 'Get information about displays',
    deprecated: true,
    successDescription: 'Display info retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(DisplayInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolboxSandboxIdToolboxComputeruseDisplayWindows = os
  .route({
    method: 'GET',
    path: '/toolbox/{sandboxId}/toolbox/computeruse/display/windows',
    tags: ['toolbox'],
    summary: '[DEPRECATED] Get windows',
    description: 'Get list of open windows',
    deprecated: true,
    successDescription: 'Windows list retrieved successfully',
  })
  .input(type({ sandboxId: type('string') }))
  .output(WindowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
