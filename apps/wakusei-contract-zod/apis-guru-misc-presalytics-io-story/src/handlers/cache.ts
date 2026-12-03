import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCache = os.postCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCacheNonce = os.getCacheNonce.handler(async ({ input }) => { throw new Error('Not implemented') })
