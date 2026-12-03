import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrations = os.postIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsIntegrationId = os.getIntegrationsIntegrationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIntegrationsIntegrationId = os.deleteIntegrationsIntegrationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchIntegrationsIntegrationId = os.patchIntegrationsIntegrationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsIntegrationIdActivate = os.getIntegrationsIntegrationIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
