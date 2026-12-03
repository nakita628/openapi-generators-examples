import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviders = os.getProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersProvider = os.getProvidersProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersProviderTemplates = os.getProvidersProviderTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
