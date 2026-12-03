import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getToolboxSandboxIdToolboxProjectDir = os.getToolboxSandboxIdToolboxProjectDir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxUserHomeDir =
  os.getToolboxSandboxIdToolboxUserHomeDir.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxWorkDir = os.getToolboxSandboxIdToolboxWorkDir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxFiles = os.getToolboxSandboxIdToolboxFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteToolboxSandboxIdToolboxFiles = os.deleteToolboxSandboxIdToolboxFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxFilesDownload =
  os.getToolboxSandboxIdToolboxFilesDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxFilesBulkDownload =
  os.postToolboxSandboxIdToolboxFilesBulkDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxFilesFind = os.getToolboxSandboxIdToolboxFilesFind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxFilesFolder =
  os.postToolboxSandboxIdToolboxFilesFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxFilesInfo = os.getToolboxSandboxIdToolboxFilesInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxFilesMove = os.postToolboxSandboxIdToolboxFilesMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxFilesPermissions =
  os.postToolboxSandboxIdToolboxFilesPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxFilesReplace =
  os.postToolboxSandboxIdToolboxFilesReplace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxFilesSearch =
  os.getToolboxSandboxIdToolboxFilesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxFilesUpload =
  os.postToolboxSandboxIdToolboxFilesUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxFilesBulkUpload =
  os.postToolboxSandboxIdToolboxFilesBulkUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxGitAdd = os.postToolboxSandboxIdToolboxGitAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxGitBranches =
  os.getToolboxSandboxIdToolboxGitBranches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxGitBranches =
  os.postToolboxSandboxIdToolboxGitBranches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToolboxSandboxIdToolboxGitBranches =
  os.deleteToolboxSandboxIdToolboxGitBranches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxGitClone = os.postToolboxSandboxIdToolboxGitClone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxGitCommit = os.postToolboxSandboxIdToolboxGitCommit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxGitHistory = os.getToolboxSandboxIdToolboxGitHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxGitPull = os.postToolboxSandboxIdToolboxGitPull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxGitPush = os.postToolboxSandboxIdToolboxGitPush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxGitCheckout =
  os.postToolboxSandboxIdToolboxGitCheckout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxGitStatus = os.getToolboxSandboxIdToolboxGitStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxProcessExecute =
  os.postToolboxSandboxIdToolboxProcessExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxProcessSession =
  os.getToolboxSandboxIdToolboxProcessSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxProcessSession =
  os.postToolboxSandboxIdToolboxProcessSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxProcessSessionSessionId =
  os.getToolboxSandboxIdToolboxProcessSessionSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToolboxSandboxIdToolboxProcessSessionSessionId =
  os.deleteToolboxSandboxIdToolboxProcessSessionSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxProcessSessionSessionIdExec =
  os.postToolboxSandboxIdToolboxProcessSessionSessionIdExec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId =
  os.getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs =
  os.getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getToolboxSandboxIdToolboxProcessPty = os.getToolboxSandboxIdToolboxProcessPty.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxProcessPty =
  os.postToolboxSandboxIdToolboxProcessPty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxProcessPtySessionId =
  os.getToolboxSandboxIdToolboxProcessPtySessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToolboxSandboxIdToolboxProcessPtySessionId =
  os.deleteToolboxSandboxIdToolboxProcessPtySessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxProcessPtySessionIdResize =
  os.postToolboxSandboxIdToolboxProcessPtySessionIdResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxLspCompletions =
  os.postToolboxSandboxIdToolboxLspCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxLspDidClose =
  os.postToolboxSandboxIdToolboxLspDidClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxLspDidOpen =
  os.postToolboxSandboxIdToolboxLspDidOpen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxLspDocumentSymbols =
  os.getToolboxSandboxIdToolboxLspDocumentSymbols.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxLspStart = os.postToolboxSandboxIdToolboxLspStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postToolboxSandboxIdToolboxLspStop = os.postToolboxSandboxIdToolboxLspStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getToolboxSandboxIdToolboxLspWorkspaceSymbols =
  os.getToolboxSandboxIdToolboxLspWorkspaceSymbols.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseStart =
  os.postToolboxSandboxIdToolboxComputeruseStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseStop =
  os.postToolboxSandboxIdToolboxComputeruseStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseStatus =
  os.getToolboxSandboxIdToolboxComputeruseStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus =
  os.getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart =
  os.postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs =
  os.getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors =
  os.getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseMousePosition =
  os.getToolboxSandboxIdToolboxComputeruseMousePosition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseMouseMove =
  os.postToolboxSandboxIdToolboxComputeruseMouseMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseMouseClick =
  os.postToolboxSandboxIdToolboxComputeruseMouseClick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseMouseDrag =
  os.postToolboxSandboxIdToolboxComputeruseMouseDrag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseMouseScroll =
  os.postToolboxSandboxIdToolboxComputeruseMouseScroll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseKeyboardType =
  os.postToolboxSandboxIdToolboxComputeruseKeyboardType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseKeyboardKey =
  os.postToolboxSandboxIdToolboxComputeruseKeyboardKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postToolboxSandboxIdToolboxComputeruseKeyboardHotkey =
  os.postToolboxSandboxIdToolboxComputeruseKeyboardHotkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseScreenshot =
  os.getToolboxSandboxIdToolboxComputeruseScreenshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseScreenshotRegion =
  os.getToolboxSandboxIdToolboxComputeruseScreenshotRegion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseScreenshotCompressed =
  os.getToolboxSandboxIdToolboxComputeruseScreenshotCompressed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed =
  os.getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getToolboxSandboxIdToolboxComputeruseDisplayInfo =
  os.getToolboxSandboxIdToolboxComputeruseDisplayInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolboxSandboxIdToolboxComputeruseDisplayWindows =
  os.getToolboxSandboxIdToolboxComputeruseDisplayWindows.handler(async ({ input }) => { throw new Error('Not implemented') })
