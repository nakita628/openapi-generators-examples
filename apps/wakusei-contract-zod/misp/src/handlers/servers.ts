import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postServersAdd = os.postServersAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServersEditServerId = os.putServersEditServerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersDeleteServerId = os.postServersDeleteServerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServers = os.getServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersPullServerIdPullTechnique = os.getServersPullServerIdPullTechnique.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersPushServerIdPushTechnique = os.getServersPushServerIdPushTechnique.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersGetVersion = os.getServersGetVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersGetPyMISPVersion = os.getServersGetPyMISPVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersServerSettings = os.getServersServerSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersGetWorkers = os.getServersGetWorkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersStartWorkerWorkerType = os.postServersStartWorkerWorkerType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersStopWorkerWorkerPid = os.postServersStopWorkerWorkerPid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersKillAllWorkers = os.postServersKillAllWorkers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersRestartWorkers = os.postServersRestartWorkers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersRestartDeadWorkers = os.postServersRestartDeadWorkers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersUpdate = os.postServersUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersUpdateJSON = os.postServersUpdateJSON.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersCache = os.postServersCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersCreateSync = os.postServersCreateSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersGetInstanceUUID = os.getServersGetInstanceUUID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersGetSettingSettingName = os.getServersGetSettingSettingName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServersServerSettingsEditSettingName =
  os.postServersServerSettingsEditSettingName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersImport = os.postServersImport.handler(async ({ input }) => { throw new Error('Not implemented') })
