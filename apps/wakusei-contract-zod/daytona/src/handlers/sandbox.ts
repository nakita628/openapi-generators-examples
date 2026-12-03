import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSandbox = os.getSandbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandbox = os.postSandbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxPaginated = os.getSandboxPaginated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxForRunner = os.getSandboxForRunner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSandboxIdOrName = os.getSandboxSandboxIdOrName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSandboxSandboxIdOrName = os.deleteSandboxSandboxIdOrName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameRecover = os.postSandboxSandboxIdOrNameRecover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameStart = os.postSandboxSandboxIdOrNameStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameStop = os.postSandboxSandboxIdOrNameStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNamePause = os.postSandboxSandboxIdOrNamePause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameResize = os.postSandboxSandboxIdOrNameResize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSandboxSandboxIdOrNameLabels = os.putSandboxSandboxIdOrNameLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSandboxSandboxIdState = os.putSandboxSandboxIdState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameBackup = os.postSandboxSandboxIdOrNameBackup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameSnapshot = os.postSandboxSandboxIdOrNameSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameFork = os.postSandboxSandboxIdOrNameFork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrNameForks = os.getSandboxSandboxIdOrNameForks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrNameParent = os.getSandboxSandboxIdOrNameParent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrNameAncestors = os.getSandboxSandboxIdOrNameAncestors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNamePublicIsPublic =
  os.postSandboxSandboxIdOrNamePublicIsPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdLastActivity = os.postSandboxSandboxIdLastActivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxSandboxIdOrNameAutostopInterval =
  os.postSandboxSandboxIdOrNameAutostopInterval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameAutoarchiveInterval =
  os.postSandboxSandboxIdOrNameAutoarchiveInterval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameAutodeleteInterval =
  os.postSandboxSandboxIdOrNameAutodeleteInterval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameNetworkSettings =
  os.postSandboxSandboxIdOrNameNetworkSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameArchive = os.postSandboxSandboxIdOrNameArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrNamePortsPortPreviewUrl =
  os.getSandboxSandboxIdOrNamePortsPortPreviewUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl =
  os.getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire =
  os.postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSandboxIdOrNameBuildLogs = os.getSandboxSandboxIdOrNameBuildLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrNameBuildLogsUrl =
  os.getSandboxSandboxIdOrNameBuildLogsUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxSandboxIdOrNameSshAccess = os.postSandboxSandboxIdOrNameSshAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSandboxSandboxIdOrNameSshAccess =
  os.deleteSandboxSandboxIdOrNameSshAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSshAccessValidate = os.getSandboxSshAccessValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdToolboxProxyUrl = os.getSandboxSandboxIdToolboxProxyUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdOrganization = os.getSandboxSandboxIdOrganization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdRegionQuota = os.getSandboxSandboxIdRegionQuota.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdTelemetryLogs = os.getSandboxSandboxIdTelemetryLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdTelemetryTraces = os.getSandboxSandboxIdTelemetryTraces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxSandboxIdTelemetryTracesTraceId =
  os.getSandboxSandboxIdTelemetryTracesTraceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSandboxIdTelemetryMetrics = os.getSandboxSandboxIdTelemetryMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
