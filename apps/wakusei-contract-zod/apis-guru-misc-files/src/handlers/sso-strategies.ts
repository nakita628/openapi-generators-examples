import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSsoStrategies = os.getSsoStrategies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSsoStrategiesId = os.getSsoStrategiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSsoStrategiesIdSync = os.postSsoStrategiesIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
