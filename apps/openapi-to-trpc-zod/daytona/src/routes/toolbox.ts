import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ sandboxId: z.string() }))
    .output(ProjectDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxUserHomeDir: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(UserHomeDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxWorkDir: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(WorkDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFiles: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string().exactOptional() }))
    .output(z.array(FileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxFiles: t.procedure
    .input(
      z.object({ sandboxId: z.string(), recursive: z.boolean().exactOptional(), path: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesDownload: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkDownload: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        paths: z.array(z.string()).meta({ description: 'List of remote file paths to download' }),
      }),
    )
    .output(z.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesFind: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), pattern: z.string() }))
    .output(z.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesFolder: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), mode: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesInfo: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(FileInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesMove: t.procedure
    .input(z.object({ sandboxId: z.string(), source: z.string(), destination: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesPermissions: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        owner: z.string().exactOptional(),
        group: z.string().exactOptional(),
        mode: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesReplace: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        files: z.array(z.string()),
        pattern: z.string(),
        newValue: z.string(),
      }),
    )
    .output(z.array(ReplaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesSearch: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), pattern: z.string() }))
    .output(SearchFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesUpload: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkUpload: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitAdd: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        files: z.array(z.string()).meta({ description: 'files to add (use . for all files)' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(ListBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitClone: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        url: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        commit_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCommit: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        message: z.string(),
        author: z.string(),
        email: z.string(),
        allow_empty: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow creating an empty commit when no changes are staged' })
          .exactOptional(),
      }),
    )
    .output(GitCommitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitHistory: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(z.array(GitCommitInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPull: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPush: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCheckout: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string(), branch: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitStatus: t.procedure
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(GitStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessExecute: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        command: z.string(),
        cwd: z.string().meta({ description: 'Current working directory' }).exactOptional(),
        timeout: z
          .number()
          .meta({ description: 'Timeout in seconds, defaults to 10 seconds' })
          .exactOptional(),
      }),
    )
    .output(ExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(z.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        sessionId: z
          .string()
          .meta({ description: 'The ID of the session', examples: ['session-123'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSessionSessionIdExec: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        command: z.string().meta({ description: 'The command to execute', examples: ['ls -la'] }),
        runAsync: z
          .boolean()
          .meta({ description: 'Whether to execute the command asynchronously', examples: [false] })
          .exactOptional(),
        async: z
          .boolean()
          .meta({
            description:
              'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
            examples: [false],
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(SessionExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId: t.procedure
    .input(z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }))
    .output(CommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        commandId: z.string(),
        follow: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(PtyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the PTY session',
            examples: ['pty-session-12345'],
          }),
        cwd: z
          .string()
          .meta({
            description:
              "Starting directory for the PTY session, defaults to the sandbox's working directory",
            examples: ['/home/user'],
          })
          .exactOptional(),
        envs: z
          .object({})
          .meta({
            description: 'Environment variables for the PTY session',
            examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
          })
          .exactOptional(),
        cols: z
          .number()
          .meta({ description: 'Number of terminal columns', examples: [80] })
          .exactOptional(),
        rows: z
          .number()
          .meta({ description: 'Number of terminal rows', examples: [24] })
          .exactOptional(),
        lazyStart: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to start the PTY session lazily (only start when first client connects)',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(PtyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
    .output(PtySessionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPtySessionIdResize: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        cols: z.number().meta({ description: 'Number of terminal columns', examples: [80] }),
        rows: z.number().meta({ description: 'Number of terminal rows', examples: [24] }),
      }),
    )
    .output(PtySessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspCompletions: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
        position: PositionSchema,
        context: CompletionContextSchema.exactOptional(),
      }),
    )
    .output(CompletionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidClose: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidOpen: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspDocumentSymbols: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string(),
        pathToProject: z.string(),
        uri: z.string(),
      }),
    )
    .output(z.array(LspSymbolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStart: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStop: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspWorkspaceSymbols: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        languageId: z.string(),
        pathToProject: z.string(),
        query: z.string(),
      }),
    )
    .output(z.array(LspSymbolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStart: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(ComputerUseStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStop: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(ComputerUseStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseStatus: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(ComputerUseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus: t.procedure
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
    .output(ProcessStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart: t.procedure
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
    .output(ProcessRestartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs: t.procedure
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
    .output(ProcessLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors: t.procedure
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
    .output(ProcessErrorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseMousePosition: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(MousePositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseMove: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The target X coordinate to move the mouse cursor to',
            examples: [150],
          }),
        y: z
          .number()
          .meta({
            description: 'The target Y coordinate to move the mouse cursor to',
            examples: [250],
          }),
      }),
    )
    .output(MouseMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseClick: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The X coordinate where to perform the mouse click',
            examples: [100],
          }),
        y: z
          .number()
          .meta({
            description: 'The Y coordinate where to perform the mouse click',
            examples: [200],
          }),
        button: z
          .string()
          .meta({
            description: 'The mouse button to click (left, right, middle). Defaults to left',
            examples: ['left'],
          })
          .exactOptional(),
        double: z
          .boolean()
          .meta({
            description: 'Whether to perform a double-click instead of a single click',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(MouseClickResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseDrag: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        startX: z
          .number()
          .meta({
            description: 'The starting X coordinate for the drag operation',
            examples: [100],
          }),
        startY: z
          .number()
          .meta({
            description: 'The starting Y coordinate for the drag operation',
            examples: [200],
          }),
        endX: z
          .number()
          .meta({ description: 'The ending X coordinate for the drag operation', examples: [300] }),
        endY: z
          .number()
          .meta({ description: 'The ending Y coordinate for the drag operation', examples: [400] }),
        button: z
          .string()
          .meta({
            description:
              'The mouse button to use for dragging (left, right, middle). Defaults to left',
            examples: ['left'],
          })
          .exactOptional(),
      }),
    )
    .output(MouseDragResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseScroll: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The X coordinate where to perform the scroll operation',
            examples: [100],
          }),
        y: z
          .number()
          .meta({
            description: 'The Y coordinate where to perform the scroll operation',
            examples: [200],
          }),
        direction: z
          .string()
          .meta({ description: 'The scroll direction (up, down)', examples: ['down'] }),
        amount: z
          .number()
          .meta({
            description: 'The number of scroll units to scroll. Defaults to 1',
            examples: [3],
          })
          .exactOptional(),
      }),
    )
    .output(MouseScrollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardType: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        text: z
          .string()
          .meta({
            description: 'The text to type using the keyboard',
            examples: ['Hello, World!'],
          }),
        delay: z
          .number()
          .meta({
            description: 'Delay in milliseconds between keystrokes. Defaults to 0',
            examples: [100],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardKey: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        key: z
          .string()
          .meta({
            description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
            examples: ['enter'],
          }),
        modifiers: z
          .array(z.string())
          .meta({
            description:
              'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
            examples: [['ctrl', 'shift']],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkey: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        keys: z
          .string()
          .meta({
            description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
            examples: ['ctrl+c'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshot: t.procedure
    .input(z.object({ sandboxId: z.string(), show_cursor: z.boolean().exactOptional() }))
    .output(ScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegion: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        show_cursor: z.boolean().exactOptional(),
        height: z.number(),
        width: z.number(),
        y: z.number(),
        x: z.number(),
      }),
    )
    .output(RegionScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressed: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        scale: z.number().exactOptional(),
        quality: z.number().exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.boolean().exactOptional(),
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        scale: z.number().exactOptional(),
        quality: z.number().exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.boolean().exactOptional(),
        height: z.number(),
        width: z.number(),
        y: z.number(),
        x: z.number(),
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayInfo: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(DisplayInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayWindows: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(WindowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
