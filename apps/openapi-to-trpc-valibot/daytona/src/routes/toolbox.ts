import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ sandboxId: v.string() }))
    .output(ProjectDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxUserHomeDir: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(UserHomeDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxWorkDir: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(WorkDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFiles: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.optional(v.string()) }))
    .output(v.array(FileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxFiles: t.procedure
    .input(
      v.object({ sandboxId: v.string(), recursive: v.optional(v.boolean()), path: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesDownload: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkDownload: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        paths: v.pipe(v.array(v.string()), v.description('List of remote file paths to download')),
      }),
    )
    .output(v.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesFind: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), pattern: v.string() }))
    .output(v.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesFolder: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), mode: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesInfo: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(FileInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesMove: t.procedure
    .input(v.object({ sandboxId: v.string(), source: v.string(), destination: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesPermissions: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        owner: v.optional(v.string()),
        group: v.optional(v.string()),
        mode: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesReplace: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        files: v.array(v.string()),
        pattern: v.string(),
        newValue: v.string(),
      }),
    )
    .output(v.array(ReplaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesSearch: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), pattern: v.string() }))
    .output(SearchFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesUpload: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkUpload: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitAdd: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        files: v.pipe(v.array(v.string()), v.description('files to add (use . for all files)')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(ListBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitClone: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        url: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
        branch: v.optional(v.string()),
        commit_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCommit: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        message: v.string(),
        author: v.string(),
        email: v.string(),
        allow_empty: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow creating an empty commit when no changes are staged'),
        ),
      }),
    )
    .output(GitCommitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitHistory: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(v.array(GitCommitInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPull: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPush: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCheckout: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string(), branch: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitStatus: t.procedure
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(GitStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessExecute: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        command: v.string(),
        cwd: v.optional(v.pipe(v.string(), v.description('Current working directory'))),
        timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout in seconds, defaults to 10 seconds')),
        ),
      }),
    )
    .output(ExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(v.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        sessionId: v.pipe(
          v.string(),
          v.description('The ID of the session'),
          v.metadata({ examples: ['session-123'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSessionSessionIdExec: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        command: v.pipe(
          v.string(),
          v.description('The command to execute'),
          v.metadata({ examples: ['ls -la'] }),
        ),
        runAsync: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to execute the command asynchronously'),
            v.metadata({ examples: [false] }),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
            ),
            v.metadata({ examples: [false], deprecated: true }),
          ),
        ),
      }),
    )
    .output(SessionExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId: t.procedure
    .input(v.object({ sandboxId: v.string(), sessionId: v.string(), commandId: v.string() }))
    .output(CommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        commandId: v.string(),
        follow: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(PtyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the PTY session'),
          v.metadata({ examples: ['pty-session-12345'] }),
        ),
        cwd: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Starting directory for the PTY session, defaults to the sandbox's working directory",
            ),
            v.metadata({ examples: ['/home/user'] }),
          ),
        ),
        envs: v.optional(
          v.pipe(
            v.object({}),
            v.description('Environment variables for the PTY session'),
            v.metadata({ examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }] }),
          ),
        ),
        cols: v.optional(
          v.pipe(
            v.number(),
            v.description('Number of terminal columns'),
            v.metadata({ examples: [80] }),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.description('Number of terminal rows'),
            v.metadata({ examples: [24] }),
          ),
        ),
        lazyStart: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to start the PTY session lazily (only start when first client connects)',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(PtyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
    .output(PtySessionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPtySessionIdResize: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        cols: v.pipe(
          v.number(),
          v.description('Number of terminal columns'),
          v.metadata({ examples: [80] }),
        ),
        rows: v.pipe(
          v.number(),
          v.description('Number of terminal rows'),
          v.metadata({ examples: [24] }),
        ),
      }),
    )
    .output(PtySessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspCompletions: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
        position: PositionSchema,
        context: v.optional(CompletionContextSchema),
      }),
    )
    .output(CompletionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidClose: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidOpen: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspDocumentSymbols: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.string(),
        pathToProject: v.string(),
        uri: v.string(),
      }),
    )
    .output(v.array(LspSymbolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStart: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStop: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspWorkspaceSymbols: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        languageId: v.string(),
        pathToProject: v.string(),
        query: v.string(),
      }),
    )
    .output(v.array(LspSymbolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStart: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(ComputerUseStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStop: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(ComputerUseStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseStatus: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(ComputerUseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus: t.procedure
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
    .output(ProcessStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart: t.procedure
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
    .output(ProcessRestartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs: t.procedure
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
    .output(ProcessLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors: t.procedure
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
    .output(ProcessErrorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseMousePosition: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(MousePositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseMove: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The target X coordinate to move the mouse cursor to'),
          v.metadata({ examples: [150] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The target Y coordinate to move the mouse cursor to'),
          v.metadata({ examples: [250] }),
        ),
      }),
    )
    .output(MouseMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseClick: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The X coordinate where to perform the mouse click'),
          v.metadata({ examples: [100] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The Y coordinate where to perform the mouse click'),
          v.metadata({ examples: [200] }),
        ),
        button: v.optional(
          v.pipe(
            v.string(),
            v.description('The mouse button to click (left, right, middle). Defaults to left'),
            v.metadata({ examples: ['left'] }),
          ),
        ),
        double: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to perform a double-click instead of a single click'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(MouseClickResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseDrag: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        startX: v.pipe(
          v.number(),
          v.description('The starting X coordinate for the drag operation'),
          v.metadata({ examples: [100] }),
        ),
        startY: v.pipe(
          v.number(),
          v.description('The starting Y coordinate for the drag operation'),
          v.metadata({ examples: [200] }),
        ),
        endX: v.pipe(
          v.number(),
          v.description('The ending X coordinate for the drag operation'),
          v.metadata({ examples: [300] }),
        ),
        endY: v.pipe(
          v.number(),
          v.description('The ending Y coordinate for the drag operation'),
          v.metadata({ examples: [400] }),
        ),
        button: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The mouse button to use for dragging (left, right, middle). Defaults to left',
            ),
            v.metadata({ examples: ['left'] }),
          ),
        ),
      }),
    )
    .output(MouseDragResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseScroll: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The X coordinate where to perform the scroll operation'),
          v.metadata({ examples: [100] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The Y coordinate where to perform the scroll operation'),
          v.metadata({ examples: [200] }),
        ),
        direction: v.pipe(
          v.string(),
          v.description('The scroll direction (up, down)'),
          v.metadata({ examples: ['down'] }),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of scroll units to scroll. Defaults to 1'),
            v.metadata({ examples: [3] }),
          ),
        ),
      }),
    )
    .output(MouseScrollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardType: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        text: v.pipe(
          v.string(),
          v.description('The text to type using the keyboard'),
          v.metadata({ examples: ['Hello, World!'] }),
        ),
        delay: v.optional(
          v.pipe(
            v.number(),
            v.description('Delay in milliseconds between keystrokes. Defaults to 0'),
            v.metadata({ examples: [100] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardKey: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        key: v.pipe(
          v.string(),
          v.description('The key to press (e.g., a, b, c, enter, space, etc.)'),
          v.metadata({ examples: ['enter'] }),
        ),
        modifiers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
            ),
            v.metadata({ examples: [['ctrl', 'shift']] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkey: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        keys: v.pipe(
          v.string(),
          v.description('The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")'),
          v.metadata({ examples: ['ctrl+c'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshot: t.procedure
    .input(v.object({ sandboxId: v.string(), show_cursor: v.optional(v.boolean()) }))
    .output(ScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegion: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        show_cursor: v.optional(v.boolean()),
        height: v.number(),
        width: v.number(),
        y: v.number(),
        x: v.number(),
      }),
    )
    .output(RegionScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressed: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        scale: v.optional(v.number()),
        quality: v.optional(v.number()),
        format: v.optional(v.string()),
        show_cursor: v.optional(v.boolean()),
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        scale: v.optional(v.number()),
        quality: v.optional(v.number()),
        format: v.optional(v.string()),
        show_cursor: v.optional(v.boolean()),
        height: v.number(),
        width: v.number(),
        y: v.number(),
        x: v.number(),
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayInfo: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(DisplayInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayWindows: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(WindowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
