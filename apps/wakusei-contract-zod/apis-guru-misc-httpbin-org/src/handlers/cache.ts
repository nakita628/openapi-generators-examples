import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCache = os.getCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCacheValue = os.getCacheValue.handler(async ({ input }) => { throw new Error('Not implemented') })
