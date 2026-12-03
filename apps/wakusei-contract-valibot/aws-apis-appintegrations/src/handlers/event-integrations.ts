import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventIntegrations = os.getEventIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventIntegrations = os.postEventIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventIntegrationsName = os.getEventIntegrationsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventIntegrationsName = os.deleteEventIntegrationsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEventIntegrationsName = os.patchEventIntegrationsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventIntegrationsNameAssociations = os.getEventIntegrationsNameAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
