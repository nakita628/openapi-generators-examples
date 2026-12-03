import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationsIntegration = os.deleteIntegrationsIntegration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
