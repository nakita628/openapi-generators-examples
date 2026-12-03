import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrationsHubList = os.getIntegrationsHubList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsHubAppMeta = os.getIntegrationsHubAppMeta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
