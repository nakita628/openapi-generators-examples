import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const toolboxRouter = t.router({
  getToolboxSandboxIdToolboxProjectDir: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectDirResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxUserHomeDir: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserHomeDirResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxWorkDir: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkDirResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          recursive: Schema.optionalKey(Schema.Boolean),
          path: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          paths: Schema.Array(Schema.String).annotate({
            description: 'List of remote file paths to download',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, pattern: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, mode: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(FileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          source: Schema.String,
          destination: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          path: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          files: Schema.Array(Schema.String),
          pattern: Schema.String,
          newValue: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReplaceResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, pattern: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          path: Schema.String,
          files: Schema.Array(Schema.String).annotate({
            description: 'files to add (use . for all files)',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ListBranchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          url: Schema.String,
          path: Schema.String,
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          commit_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          path: Schema.String,
          message: Schema.String,
          author: Schema.String,
          email: Schema.String,
          allow_empty: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Allow creating an empty commit when no changes are staged' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitCommitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GitCommitInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          path: Schema.String,
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          path: Schema.String,
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCheckout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, path: Schema.String, branch: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GitStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          command: Schema.String,
          cwd: Schema.optionalKey(
            Schema.String.annotate({ description: 'Current working directory' }),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout in seconds, defaults to 10 seconds' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String.annotate({
            description: 'The ID of the session',
            jsonSchemaExamples: ['session-123'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSessionSessionIdExec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          command: Schema.String.annotate({
            description: 'The command to execute',
            jsonSchemaExamples: ['ls -la'],
          }),
          runAsync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to execute the command asynchronously',
              jsonSchemaExamples: [false],
            }),
          ),
          async: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
              jsonSchemaExamples: [false],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
          follow: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PtyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier for the PTY session',
            jsonSchemaExamples: ['pty-session-12345'],
          }),
          cwd: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Starting directory for the PTY session, defaults to the sandbox's working directory",
              jsonSchemaExamples: ['/home/user'],
            }),
          ),
          envs: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Environment variables for the PTY session',
              jsonSchemaExamples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
            }),
          ),
          cols: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of terminal columns',
              jsonSchemaExamples: [80],
            }),
          ),
          rows: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of terminal rows',
              jsonSchemaExamples: [24],
            }),
          ),
          lazyStart: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to start the PTY session lazily (only start when first client connects)',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PtyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PtySessionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPtySessionIdResize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          cols: Schema.Number.annotate({
            description: 'Number of terminal columns',
            jsonSchemaExamples: [80],
          }),
          rows: Schema.Number.annotate({
            description: 'Number of terminal rows',
            jsonSchemaExamples: [24],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PtySessionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspCompletions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String.annotate({ description: 'Language identifier' }),
          pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
          uri: Schema.String.annotate({ description: 'Document URI' }),
          position: PositionSchema,
          context: Schema.optionalKey(CompletionContextSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompletionListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String.annotate({ description: 'Language identifier' }),
          pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
          uri: Schema.String.annotate({ description: 'Document URI' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String.annotate({ description: 'Language identifier' }),
          pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
          uri: Schema.String.annotate({ description: 'Document URI' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspDocumentSymbols: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String,
          pathToProject: Schema.String,
          uri: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String.annotate({ description: 'Language identifier' }),
          pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String.annotate({ description: 'Language identifier' }),
          pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspWorkspaceSymbols: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          languageId: Schema.String,
          pathToProject: Schema.String,
          query: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComputerUseStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComputerUseStopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComputerUseStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcessStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcessRestartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcessLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcessErrorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseMousePosition: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MousePositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          x: Schema.Number.annotate({
            description: 'The target X coordinate to move the mouse cursor to',
            jsonSchemaExamples: [150],
          }),
          y: Schema.Number.annotate({
            description: 'The target Y coordinate to move the mouse cursor to',
            jsonSchemaExamples: [250],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MouseMoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseClick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          x: Schema.Number.annotate({
            description: 'The X coordinate where to perform the mouse click',
            jsonSchemaExamples: [100],
          }),
          y: Schema.Number.annotate({
            description: 'The Y coordinate where to perform the mouse click',
            jsonSchemaExamples: [200],
          }),
          button: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The mouse button to click (left, right, middle). Defaults to left',
              jsonSchemaExamples: ['left'],
            }),
          ),
          double: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to perform a double-click instead of a single click',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MouseClickResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseDrag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          startX: Schema.Number.annotate({
            description: 'The starting X coordinate for the drag operation',
            jsonSchemaExamples: [100],
          }),
          startY: Schema.Number.annotate({
            description: 'The starting Y coordinate for the drag operation',
            jsonSchemaExamples: [200],
          }),
          endX: Schema.Number.annotate({
            description: 'The ending X coordinate for the drag operation',
            jsonSchemaExamples: [300],
          }),
          endY: Schema.Number.annotate({
            description: 'The ending Y coordinate for the drag operation',
            jsonSchemaExamples: [400],
          }),
          button: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The mouse button to use for dragging (left, right, middle). Defaults to left',
              jsonSchemaExamples: ['left'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MouseDragResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          x: Schema.Number.annotate({
            description: 'The X coordinate where to perform the scroll operation',
            jsonSchemaExamples: [100],
          }),
          y: Schema.Number.annotate({
            description: 'The Y coordinate where to perform the scroll operation',
            jsonSchemaExamples: [200],
          }),
          direction: Schema.String.annotate({
            description: 'The scroll direction (up, down)',
            jsonSchemaExamples: ['down'],
          }),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of scroll units to scroll. Defaults to 1',
              jsonSchemaExamples: [3],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MouseScrollResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          text: Schema.String.annotate({
            description: 'The text to type using the keyboard',
            jsonSchemaExamples: ['Hello, World!'],
          }),
          delay: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Delay in milliseconds between keystrokes. Defaults to 0',
              jsonSchemaExamples: [100],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          key: Schema.String.annotate({
            description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
            jsonSchemaExamples: ['enter'],
          }),
          modifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
              jsonSchemaExamples: [['ctrl', 'shift']],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          keys: Schema.String.annotate({
            description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
            jsonSchemaExamples: ['ctrl+c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          show_cursor: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScreenshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          show_cursor: Schema.optionalKey(Schema.Boolean),
          height: Schema.Number,
          width: Schema.Number,
          y: Schema.Number,
          x: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionScreenshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          scale: Schema.optionalKey(Schema.Number),
          quality: Schema.optionalKey(Schema.Number),
          format: Schema.optionalKey(Schema.String),
          show_cursor: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          scale: Schema.optionalKey(Schema.Number),
          quality: Schema.optionalKey(Schema.Number),
          format: Schema.optionalKey(Schema.String),
          show_cursor: Schema.optionalKey(Schema.Boolean),
          height: Schema.Number,
          width: Schema.Number,
          y: Schema.Number,
          x: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisplayInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayWindows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WindowsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
