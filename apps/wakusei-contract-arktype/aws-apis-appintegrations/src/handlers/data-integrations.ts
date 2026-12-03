import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataIntegrations = os.getDataIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataIntegrations = os.postDataIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataIntegrationsIdentifier = os.getDataIntegrationsIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDataIntegrationsIdentifier = os.deleteDataIntegrationsIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDataIntegrationsIdentifier = os.patchDataIntegrationsIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataIntegrationsIdentifierAssociations =
  os.getDataIntegrationsIdentifierAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
