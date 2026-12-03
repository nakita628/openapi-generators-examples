import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrations = os.postIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntegrationsQuickstart = os.postIntegrationsQuickstart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsUniqueKey = os.getIntegrationsUniqueKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationsUniqueKey = os.deleteIntegrationsUniqueKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchIntegrationsUniqueKey = os.patchIntegrationsUniqueKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsUniqueKeyFunctions = os.getIntegrationsUniqueKeyFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsUniqueKeyFunctionsName =
  os.getIntegrationsUniqueKeyFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntegrationsUniqueKeyFunctionsName =
  os.deleteIntegrationsUniqueKeyFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsUniqueKeyFunctionsNameCode =
  os.getIntegrationsUniqueKeyFunctionsNameCode.handler(async ({ input }) => { throw new Error('Not implemented') })
