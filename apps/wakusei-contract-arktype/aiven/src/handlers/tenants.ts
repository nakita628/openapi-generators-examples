import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTenantsTenantPrivatelinkAvailability =
  os.getTenantsTenantPrivatelinkAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantsTenantStaticIpAvailability = os.getTenantsTenantStaticIpAvailability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantsTenantOsAvailablePlugins = os.getTenantsTenantOsAvailablePlugins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantsTenantPgAvailableExtensions =
  os.getTenantsTenantPgAvailableExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
