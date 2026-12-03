import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddonsConfigurationSchemasAddonNameAddonVersion =
  os.getAddonsConfigurationSchemasAddonNameAddonVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonsSupportedVersions = os.getAddonsSupportedVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
