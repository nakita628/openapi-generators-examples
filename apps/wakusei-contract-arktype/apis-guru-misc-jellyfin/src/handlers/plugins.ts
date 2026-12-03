import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlugins = os.getPlugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityInfo = os.postPluginsSecurityInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsPluginId = os.deletePluginsPluginId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsPluginIdConfiguration = os.getPluginsPluginIdConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsPluginIdConfiguration = os.postPluginsPluginIdConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsPluginIdManifest = os.postPluginsPluginIdManifest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsPluginIdVersion = os.deletePluginsPluginIdVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsPluginIdVersionDisable = os.postPluginsPluginIdVersionDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsPluginIdVersionEnable = os.postPluginsPluginIdVersionEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsPluginIdVersionImage = os.getPluginsPluginIdVersionImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
