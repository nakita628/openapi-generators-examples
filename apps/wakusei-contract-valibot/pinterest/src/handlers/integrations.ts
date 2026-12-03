import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrationsCommerce = os.postIntegrationsCommerce.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsCommerceExternalBusinessId =
  os.getIntegrationsCommerceExternalBusinessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationsCommerceExternalBusinessId =
  os.deleteIntegrationsCommerceExternalBusinessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIntegrationsCommerceExternalBusinessId =
  os.patchIntegrationsCommerceExternalBusinessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrationsLogs = os.postIntegrationsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsId = os.getIntegrationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
