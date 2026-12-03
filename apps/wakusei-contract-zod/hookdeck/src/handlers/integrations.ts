import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrations = os.postIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsId = os.getIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIntegrationsId = os.putIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationsId = os.deleteIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIntegrationsIdAttachSourceId = os.putIntegrationsIdAttachSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIntegrationsIdDetachSourceId = os.putIntegrationsIdDetachSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
