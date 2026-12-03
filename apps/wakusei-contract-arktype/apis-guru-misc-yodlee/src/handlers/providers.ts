import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviders = os.getProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersCount = os.getProvidersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersProviderId = os.getProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
