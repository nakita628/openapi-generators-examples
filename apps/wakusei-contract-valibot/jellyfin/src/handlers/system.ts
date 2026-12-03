import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemActivityLogEntries = os.getSystemActivityLogEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemConfiguration = os.getSystemConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemConfiguration = os.postSystemConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemConfigurationKey = os.getSystemConfigurationKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemConfigurationKey = os.postSystemConfigurationKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemConfigurationBranding = os.postSystemConfigurationBranding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemConfigurationMetadataOptionsDefault =
  os.getSystemConfigurationMetadataOptionsDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemEndpoint = os.getSystemEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemInfo = os.getSystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemInfoPublic = os.getSystemInfoPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemInfoStorage = os.getSystemInfoStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemLogs = os.getSystemLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemLogsLog = os.getSystemLogsLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemPing = os.getSystemPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemPing = os.postSystemPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemRestart = os.postSystemRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemShutdown = os.postSystemShutdown.handler(async ({ input }) => { throw new Error('Not implemented') })
